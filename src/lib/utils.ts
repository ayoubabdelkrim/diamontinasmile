import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge cannot tell a custom `text-*` font size from a text colour,
 * so it silently drops ours when a colour is applied alongside. Register the
 * design-system sizes (see the `--text-*` tokens in globals.css) so both win.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["2xs", "h4", "h3", "h2", "h1", "hero", "display"] }],
    },
  },
});

/** Merge conditional class names, letting later Tailwind classes win. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
