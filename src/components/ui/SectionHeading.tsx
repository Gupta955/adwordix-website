import { cn } from "@/utils/cn";
import { SplitHeadline } from "./SplitHeadline";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  size?: "lg" | "md";
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", className, as = "h2", size = "md", id }: Props) {
  return (
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Reveal><p className={cn("eyebrow mb-6", align === "center" && "justify-center")}>{eyebrow}</p></Reveal>}
      <SplitHeadline
        as={as}
        id={id}
        text={title}
        className={cn(
          "font-display font-bold uppercase leading-[0.95] text-white",
          size === "lg" ? "text-[length:var(--text-display-lg)]" : "text-[length:var(--text-display-md)]",
        )}
      />
      {description && (
        <Reveal delay={0.15}>
          <p className={cn("mt-6 text-lg leading-relaxed text-mist max-w-2xl", align === "center" && "mx-auto")}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
