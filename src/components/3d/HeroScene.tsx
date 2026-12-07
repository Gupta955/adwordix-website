"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import * as THREE from "three";
import { simplexNoise } from "./shaders";

/* ------------------------------------------------------------------ */
/* Shared pointer + scroll state (written by DOM listeners, read in frames) */
/* ------------------------------------------------------------------ */
const input = { x: 0, y: 0, scroll: 0 };

/* ------------------------------ Core orb ------------------------------ */
function MetalOrb() {
  const mesh = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uAmp: { value: 0.11 } }), []);

  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e4e0ff"),
      metalness: 1,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: 0.4,
      iridescenceIOR: 1.6,
      envMapIntensity: 2.2,
    });
    // GLSL: organic low-frequency displacement along normals
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.uniforms.uAmp = uniforms.uAmp;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\nuniform float uTime;\nuniform float uAmp;\n${simplexNoise}`)
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           float n = snoise(normal * 1.35 + vec3(uTime * 0.18));
           float n2 = snoise(normal * 3.2 - vec3(uTime * 0.12)) * 0.35;
           transformed += normal * (n + n2) * uAmp;`,
        );
    };
    return m;
  }, [uniforms]);

  useFrame((state, dt) => {
    uniforms.uTime.value += dt;
    if (!mesh.current) return;
    mesh.current.rotation.y += dt * 0.12;
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, input.y * 0.35, 0.05);
    const s = 1 - input.scroll * 0.18;
    mesh.current.scale.setScalar(THREE.MathUtils.lerp(mesh.current.scale.x, s, 0.08));
  });

  return (
    <mesh ref={mesh} material={material}>
      <icosahedronGeometry args={[1.35, 64]} />
    </mesh>
  );
}

/* Fresnel glow shell (custom GLSL) */
function GlowShell() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uColorA: { value: new THREE.Color("#665CFF") }, uColorB: { value: new THREE.Color("#00D5FF") } },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vView;
          void main(){
            vec4 mv = modelViewMatrix * vec4(position,1.0);
            vN = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColorA; uniform vec3 uColorB;
          varying vec3 vN; varying vec3 vView;
          void main(){
            float f = pow(1.0 - abs(dot(vN, vView)), 2.4);
            vec3 c = mix(uColorA, uColorB, smoothstep(-0.6, 0.8, vN.y));
            gl_FragColor = vec4(c, f * 0.9);
          }`,
      }),
    [],
  );
  return (
    <mesh material={mat} scale={1.62}>
      <sphereGeometry args={[1.35, 48, 48]} />
    </mesh>
  );
}

/* ------------------------ Network of AI nodes ------------------------ */
function NodeNetwork({ count = 70, radius = 2.35 }) {
  const group = useRef<THREE.Group>(null);
  const { positions, linePositions } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // Fibonacci sphere for even distribution + jitter
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = i * Math.PI * (3 - Math.sqrt(5));
      const jitter = 1 + Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.12;
      pts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius * jitter));
    }
    const lines: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      let links = 0;
      for (let j = i + 1; j < pts.length && links < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < radius * 0.62) {
          lines.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          links++;
        }
      }
    }
    const positions = new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]));
    return { positions, linePositions: new Float32Array(lines) };
  }, [count, radius]);

  const pointMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 } },
        vertexShader: /* glsl */ `
          uniform float uTime; uniform float uPixelRatio; varying float vPulse;
          void main(){
            vec4 mv = modelViewMatrix * vec4(position,1.0);
            vPulse = 0.55 + 0.45 * sin(uTime * 1.6 + position.x * 3.0 + position.y * 2.0);
            gl_PointSize = (9.0 + vPulse * 9.0) * uPixelRatio / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          varying float vPulse;
          void main(){
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d);
            vec3 c = mix(vec3(0.4,0.36,1.0), vec3(0.0,0.84,1.0), vPulse);
            gl_FragColor = vec4(c, a * (0.6 + vPulse * 0.4));
          }`,
      }),
    [],
  );
  const { gl } = useThree();
  useEffect(() => { pointMat.uniforms.uPixelRatio.value = gl.getPixelRatio() * 3.5; }, [gl, pointMat]);

  useFrame((_, dt) => {
    pointMat.uniforms.uTime.value += dt;
    if (!group.current) return;
    group.current.rotation.y -= dt * 0.05;
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, input.x * 0.15, 0.04);
  });

  return (
    <group ref={group}>
      <points material={pointMat}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7f74ff" transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

/* --------------------------- Orbit rings --------------------------- */
function OrbitRings() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.children.forEach((c, i) => { c.rotation.z += dt * (0.08 + i * 0.04) * (i % 2 ? -1 : 1); });
  });
  return (
    <group ref={ref}>
      {[
        { r: 2.05, rot: [1.2, 0.2, 0], color: "#665CFF", o: 0.5 },
        { r: 2.7, rot: [1.45, -0.5, 0.3], color: "#00D5FF", o: 0.32 },
        { r: 3.25, rot: [1.0, 0.7, -0.2], color: "#9B7BFF", o: 0.18 },
      ].map((ring, i) => (
        <group key={i} rotation={ring.rot as [number, number, number]}>
          <mesh>
            <torusGeometry args={[ring.r, 0.006, 8, 220]} />
            <meshBasicMaterial color={ring.color} transparent opacity={ring.o} />
          </mesh>
          {/* satellite travelling on the ring */}
          <mesh position={[ring.r, 0, 0]}>
            <sphereGeometry args={[0.045 + i * 0.01, 16, 16]} />
            <meshBasicMaterial color={ring.color} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ------------------------- Growth bar chart ------------------------- */
function GrowthChart() {
  const bars = useRef<THREE.Group>(null);
  const heights = [0.35, 0.5, 0.45, 0.7, 0.85, 1.1, 1.4];
  const start = useRef(0);
  useFrame((state) => {
    if (!bars.current) return;
    if (!start.current) start.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - start.current;
    bars.current.children.forEach((b, i) => {
      if (!(b as THREE.Mesh).isMesh) return;
      const p = THREE.MathUtils.clamp((t - 0.6 - i * 0.12) / 1.2, 0, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const h = heights[i] * (e + Math.sin(t * 1.2 + i) * 0.03);
      b.scale.y = Math.max(0.001, h);
      b.position.y = h / 2;
    });
  });
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <group position={[2.55, -1.35, 0.8]} rotation={[0.15, -0.6, 0]} scale={0.62}>
        <mesh position={[0.62, -0.03, 0]}>
          <boxGeometry args={[1.75, 0.04, 0.5]} />
          <meshPhysicalMaterial color="#1a2140" metalness={0.6} roughness={0.25} transparent opacity={0.85} />
        </mesh>
        <group ref={bars}>
          {heights.map((_, i) => (
            <mesh key={i} position={[i * 0.21, 0, 0]}>
              <boxGeometry args={[0.13, 1, 0.13]} />
              <meshStandardMaterial
                color={i === heights.length - 1 ? "#00D5FF" : "#665CFF"}
                emissive={i === heights.length - 1 ? "#00D5FF" : "#4b42d6"}
                emissiveIntensity={i === heights.length - 1 ? 1.4 : 0.55}
                metalness={0.3}
                roughness={0.3}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

/* ------------------------ Ambient data particles ------------------------ */
function DataParticles({ count = 900 }) {
  const ref = useRef<THREE.Points>(null);
  const { geometry, material } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), (Math.random() - 0.5) * 9, r * Math.sin(ph) * Math.sin(th) - 2], i * 3);
      seed[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        uniform float uTime; attribute float aSeed; varying float vA;
        void main(){
          vec3 p = position;
          p.y += mod(uTime * (0.08 + aSeed * 0.2) + aSeed * 9.0, 9.0) - 4.5 - position.y * 0.0;
          p.x += sin(uTime * 0.3 + aSeed * 20.0) * 0.15;
          vec4 mv = modelViewMatrix * vec4(p,1.0);
          vA = 0.25 + aSeed * 0.75;
          gl_PointSize = (1.5 + aSeed * 3.0) * (12.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vA;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(mix(vec3(0.6,0.48,1.0), vec3(0.0,0.84,1.0), vA), smoothstep(0.5,0.0,d) * vA * 0.8);
        }`,
    });
    return { geometry: g, material: m };
  }, [count]);
  useFrame((_, dt) => { material.uniforms.uTime.value += dt; });
  return <points ref={ref} geometry={geometry} material={material} />;
}

/* --------------------------- Camera rig --------------------------- */
function Rig() {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, input.x * 0.9, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, input.y * 0.6 + input.scroll * 1.4, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7.2 + input.scroll * 3.2, 0.05);
    camera.lookAt(target);
  });
  return null;
}

function Lights() {
  const key = useRef<THREE.PointLight>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    // mouse-following light
    if (key.current) key.current.position.lerp(tmp.set(input.x * 6, input.y * 4, 4), 0.08);
  });
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight ref={key} intensity={40} color="#00D5FF" distance={14} />
      <pointLight position={[-5, 3, -2]} intensity={50} color="#665CFF" distance={16} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#9B7BFF" position={[-4, 2, 2]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#00D5FF" position={[4, -1, 2]} scale={[5, 3, 1]} />
        <Lightformer form="ring" intensity={4} color="#ffffff" position={[0, 4, -3]} scale={3} />
        <Lightformer form="rect" intensity={1} color="#665CFF" position={[0, -4, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
    </>
  );
}

/* ------------------------------ Scene ------------------------------ */
export default function HeroScene({ active = true }: { active?: boolean }) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => { input.scroll = Math.min(1, window.scrollY / window.innerHeight); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      aria-hidden="true"
    >
      <Lights />
      <group position={[0.4, 0, 0]}>
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
          <MetalOrb />
          <GlowShell />
        </Float>
        <NodeNetwork />
        <OrbitRings />
        <GrowthChart />
      </group>
      <DataParticles />
      <Rig />
    </Canvas>
  );
}
