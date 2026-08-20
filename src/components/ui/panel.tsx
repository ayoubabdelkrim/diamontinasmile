import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type PanelTone = "surface" | "blush" | "cream" | "outline";

const tones: Record<PanelTone, string> = {
  surface: "panel",
  blush: "bg-blush-50 border border-blush-200 rounded-lg",
  cream: "bg-cream-100 border border-cream-300 rounded-lg",
  outline: "bg-transparent border border-line rounded-lg",
};

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  tone?: PanelTone;
  /** Interior padding step. */
  padding?: "none" | "sm" | "md" | "lg";
}

const paddings = {
  none: "",
  sm: "p-5",
  md: "p-7",
  lg: "p-8 sm:p-10",
} as const;

/** The generic soft surface. Cards, callouts and form panels build on it. */
export function Panel({
  tone = "surface",
  padding = "md",
  className,
  ...props
}: PanelProps) {
  return <div className={cn(tones[tone], paddings[padding], className)} {...props} />;
}

/** Arched media frame - the signature image shape of the brand. */
export function ArchFrame({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("frame-arch bg-cream-200", className)} {...props} />;
}
