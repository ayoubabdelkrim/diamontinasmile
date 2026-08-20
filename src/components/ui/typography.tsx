import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Small gold uppercase label that sits above a heading. */
export function Eyebrow({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("eyebrow", className)} {...props}>
      <span aria-hidden className="h-px w-6 bg-gold-400" />
      {children}
    </span>
  );
}

/** Hairline gold ornament, centred by default under a heading. */
export function RuleGold({ className, ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={cn("rule-gold", className)} {...props} />;
}

/** Full-width hairline divider. */
export function Divider({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="separator" className={cn("divider", className)} {...props} />;
}

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  /** Heading level for document outline. Visual size stays constant. */
  as?: "h1" | "h2" | "h3";
}

/** Eyebrow + heading + lead, the standard opening block of every section. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  as: Tag = "h2",
  className,
  ...props
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        centered ? "items-center text-center" : "items-start text-start",
        className,
      )}
      {...props}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag className={cn(centered && "max-w-[22ch]")}>{title}</Tag>
      {lead ? (
        <p className={cn("lead", centered ? "max-w-[58ch]" : "max-w-[52ch]")}>{lead}</p>
      ) : null}
    </div>
  );
}
