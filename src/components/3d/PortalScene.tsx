"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Glowing vortex portal for the final CTA — custom GLSL disc + particle tunnel. */
function PortalDisc() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 } },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float uTime; varying vec2 vUv;
          void main(){
            vec2 p = vUv - 0.5;
            float r = length(p) * 2.0;
            float a = atan(p.y, p.x);
            float swirl = sin(a * 6.0 + r * 14.0 - uTime * 1.6) * 0.5 + 0.5;
            float swirl2 = sin(a * 3.0 - r * 9.0 + uTime * 1.1) * 0.5 + 0.5;
            float ring = smoothstep(1.0, 0.86, r) * smoothstep(0.55, 0.9, r);
            float core = smoothstep(0.9, 0.0, r);
            vec3 violet = vec3(0.4, 0.36, 1.0);
            vec3 cyan = vec3(0.0, 0.84, 1.0);
            vec3 col = mix(violet, cyan, swirl) * (ring * 1.6 + core * 0.35 * swirl2);
            float alpha = (ring + core * 0.45 * (0.4 + swirl * 0.6)) * smoothstep(1.0, 0.92, r);
            gl_FragColor = vec4(col, alpha);
          }`,
      }),
    [],
  );
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s, dt) => {
    mat.uniforms.uTime.value += dt;
    if (ref.current) {
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, s.pointer.y * 0.25, 0.05);
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, s.pointer.x * 0.35, 0.05);
    }
  });
  return (
    <mesh ref={ref} material={mat}>
      <planeGeometry args={[6, 6, 1, 1]} />
    </mesh>
  );
}

function Tunnel({ count = 1400 }) {
  const { geo, mat } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.2 + Math.random() * 2.2;
      pos.set([Math.cos(a) * r, Math.sin(a) * r, -Math.random() * 14], i * 3);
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
          float z = mod(p.z + uTime * (1.2 + aSeed * 1.5), 14.0) - 14.0;
          float ang = uTime * 0.25 + z * 0.12;
          p.xy = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * p.xy;
          p.z = z;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vA = smoothstep(-14.0, -2.0, z) * (1.0 - smoothstep(-1.0, 0.0, z));
          gl_PointSize = (2.0 + aSeed * 4.0) * (10.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(mix(vec3(0.6,0.48,1.0), vec3(0.0,0.84,1.0), vA), smoothstep(0.5,0.0,d) * vA); }`,
    });
    return { geo: g, mat: m };
  }, [count]);
  useFrame((_, dt) => { mat.uniforms.uTime.value += dt; });
  return <points geometry={geo} material={mat} />;
}

export default function PortalScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: false }} frameloop={active ? "always" : "never"} aria-hidden="true">
      <Tunnel />
      <PortalDisc />
    </Canvas>
  );
}
