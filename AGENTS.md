<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Diamontina Smile — project conventions

Premium dental & smile aesthetics clinic site. Next.js App Router + TypeScript +
Tailwind CSS v4.

- The design system lives in `src/app/globals.css` and is documented in
  `docs/design-system.md`. Read it before adding UI.
- Use the semantic colour tokens (`foreground`, `muted`, `line`, `accent`,
  `surface-*`) rather than raw palette steps where one exists.
- Compose pages from `src/components/ui` (`Section`, `Container`, `Button`,
  `Panel`, `SectionHeading`) instead of re-declaring layout or button styles.
- Mobile-first, premium and minimal. Gold is an accent, never a fill. Keep
  animation restrained — hover and focus states only.
- The site is trilingual (fr / en / ar, French default). Every route lives under
  `src/app/[locale]`, and all copy comes from `src/i18n/dictionaries`. Never
  hardcode a user-facing string in a component — add it to `src/i18n/types.ts`
  and translate it in all three dictionaries. See `docs/i18n.md`.
- Arabic is RTL. Use logical properties (`start-*`/`end-*`, `ms-*`/`me-*`,
  `text-start`) rather than left/right, and position decorative offsets with
  logical insets rather than `translate-x`.
- Gallery photography is placeholder. Image sources, focal points and the
  editorial grid placement live in `src/data/gallery.ts` (language-neutral);
  titles, descriptions and alt text live in the dictionaries, matched by id.
- `/[locale]/style-guide` is a living style guide for the design system, not a
  real page.
