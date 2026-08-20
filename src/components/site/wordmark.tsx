import Link from "next/link";
import { cn } from "@/lib/utils";

/** Gold diamond mark — a facetted lozenge, drawn rather than imported. */
function DiamondMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      <path
        d="M12 1.5 22.5 12 12 22.5 1.5 12 12 1.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.5 17.5 12 12 17.5 6.5 12 12 6.5Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
        opacity="0.55"
      />
    </svg>
  );
}

interface WordmarkProps {
  /** Localised home URL, e.g. `/fr`. */
  href: string;
  /** Translated accessible label. */
  label: string;
  className?: string;
  /** Recolour for dark surfaces. */
  tone?: "default" | "onDark";
}

/**
 * The Diamontina Smile lockup: diamond mark + two-line wordmark. The brand
 * name is not translated, so it stays in Latin script in every locale — but
 * `dir="ltr"` keeps it rendering left-to-right inside an RTL page.
 */
export function Wordmark({ href, label, className, tone = "default" }: WordmarkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      dir="ltr"
      className={cn("brand-latin group inline-flex items-center gap-3", className)}
    >
      <DiamondMark
        className={cn(
          "h-6 w-6 transition-colors sm:h-7 sm:w-7",
          tone === "onDark"
            ? "text-gold-300"
            : "text-gold-400 group-hover:text-gold-500",
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.0625rem] font-normal tracking-[0.02em] sm:text-xl",
            tone === "onDark" ? "text-on-dark" : "text-charcoal-800",
          )}
        >
          Diamontina
        </span>
        <span
          className={cn(
            "mt-1 font-sans text-[0.5625rem] font-medium uppercase tracking-[0.42em]",
            tone === "onDark" ? "text-on-dark-muted" : "text-gold-600",
          )}
        >
          Smile
        </span>
      </span>
    </Link>
  );
}
