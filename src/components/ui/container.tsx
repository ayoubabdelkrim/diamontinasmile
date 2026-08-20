import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ContainerWidth = "site" | "wide" | "narrow";

const widths: Record<ContainerWidth, string> = {
  site: "container-site",
  wide: "container-wide",
  narrow: "container-narrow",
};

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** site (1248px, default) | wide (1408px) | narrow (736px) */
  width?: ContainerWidth;
  as?: ElementType;
}

/** Horizontal layout shell: max width plus the fluid page gutter. */
export function Container({
  width = "site",
  as: Tag = "div",
  className,
  ...props
}: ContainerProps) {
  return <Tag className={cn(widths[width], className)} {...props} />;
}
