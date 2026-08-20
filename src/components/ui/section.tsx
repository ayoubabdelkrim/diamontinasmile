import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerWidth } from "./container";

/** The alternating page grounds. Sections stack ivory -> blush -> cream. */
export type SectionTone = "ivory" | "surface" | "blush" | "cream" | "dark";

const tones: Record<SectionTone, string> = {
  ivory: "bg-ivory-100 text-foreground",
  surface: "bg-surface text-foreground",
  blush: "bg-blush-100 text-foreground",
  cream: "bg-cream-100 text-foreground",
  dark: "bg-surface-dark text-on-dark",
};

interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: SectionTone;
  /** Vertical rhythm: standard or the taller hero/feature spacing. */
  size?: "default" | "lg";
  /** Wrap children in a Container. Set to false to lay out full-bleed. */
  contained?: boolean;
  containerWidth?: ContainerWidth;
}

export function Section({
  tone = "ivory",
  size = "default",
  contained = true,
  containerWidth = "site",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        tones[tone],
        size === "lg" ? "section-y-lg" : "section-y",
        className,
      )}
      {...props}
    >
      {contained ? <Container width={containerWidth}>{children}</Container> : children}
    </section>
  );
}
