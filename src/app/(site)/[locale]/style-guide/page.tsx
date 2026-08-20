import {
  ArchFrame,
  Button,
  Divider,
  Eyebrow,
  Panel,
  RuleGold,
  Section,
  SectionHeading,
} from "@/components/ui";

/*
 * Temporary landing route: a living style guide for the Diamontina Smile
 * design system. It will be replaced by the real home page in a later step.
 */

const palette = [
  { name: "Blush", token: "blush-100", swatch: "bg-blush-100" },
  { name: "Blush deep", token: "blush-300", swatch: "bg-blush-300" },
  { name: "Ivory", token: "ivory-100", swatch: "bg-ivory-100" },
  { name: "Cream", token: "cream-200", swatch: "bg-cream-200" },
  { name: "Gold", token: "gold-500", swatch: "bg-gold-500" },
  { name: "Gold soft", token: "gold-300", swatch: "bg-gold-300" },
  { name: "Charcoal", token: "charcoal-800", swatch: "bg-charcoal-800" },
  { name: "Line", token: "line", swatch: "bg-line" },
];

const typeScale = [
  { label: "Display", className: "text-display font-display", sample: "Diamontina" },
  { label: "H1", className: "text-h1 font-display", sample: "A smile, refined" },
  { label: "H2", className: "text-h2 font-display", sample: "Considered dentistry" },
  { label: "H3", className: "text-h3 font-display", sample: "Treatment planning" },
  { label: "H4", className: "text-h4 font-display", sample: "Consultation" },
  { label: "Lead", className: "lead", sample: "Calm, precise, unhurried care." },
  { label: "Body", className: "text-base", sample: "Body copy set in Jost Light." },
  {
    label: "Eyebrow",
    className: "text-2xs uppercase tracking-[0.14em] text-gold-600",
    sample: "Smile aesthetics",
  },
];

const spacing = [
  { name: "gutter", note: "page inset", className: "h-3 w-gutter" },
  { name: "block", note: "stack rhythm", className: "h-3 w-block" },
  { name: "section", note: "section padding", className: "h-3 w-section" },
  { name: "section-lg", note: "hero padding", className: "h-3 w-section-lg" },
];

const radii = [
  { name: "xs", className: "rounded-xs" },
  { name: "sm", className: "rounded-sm" },
  { name: "md", className: "rounded-md" },
  { name: "lg", className: "rounded-lg" },
  { name: "xl", className: "rounded-xl" },
  { name: "2xl", className: "rounded-2xl" },
  { name: "pill", className: "rounded-pill" },
];

export default function DesignSystemPage() {
  return (
    <main>
      {/* ---------------------------------------------------------- masthead */}
      <Section tone="blush" size="lg" containerWidth="narrow">
        <div className="flex flex-col items-center gap-6 text-center">
          <Eyebrow>Foundation - step one</Eyebrow>
          <h1 className="text-display">Diamontina Smile</h1>
          <RuleGold />
          <p className="lead max-w-[46ch]">
            The global design system: colour, type, spacing, radii, buttons and the
            layout primitives every page will be built from.
          </p>
        </div>
      </Section>

      {/* ----------------------------------------------------------- colour */}
      <Section tone="ivory">
        <SectionHeading
          align="left"
          eyebrow="01 - Colour"
          title="A warm, low-contrast palette"
          lead="Ivory carries the page, blush and cream separate the bands, gold is reserved for hairlines and small marks, and charcoal does all the reading."
        />
        <div className="mt-block grid grid-cols-2 gap-5 sm:grid-cols-4">
          {palette.map((c) => (
            <div key={c.token} className="flex flex-col gap-3">
              <div
                className={`${c.swatch} h-24 rounded-md border border-line-soft shadow-subtle`}
              />
              <div>
                <p className="text-sm font-normal text-foreground">{c.name}</p>
                <p className="text-xs tracking-normal text-muted-soft">{c.token}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ------------------------------------------------------- typography */}
      <Section tone="cream">
        <SectionHeading
          align="left"
          eyebrow="02 - Typography"
          title="Fraunces for voice, Jost for clarity"
          lead="Headings use a soft optical serif; body and interface text use a geometric sans. Every step is fluid and clamps between a mobile and a desktop size."
        />
        <div className="mt-block flex flex-col">
          {typeScale.map((t, i) => (
            <div key={t.label}>
              {i > 0 ? <Divider className="bg-cream-300" /> : null}
              <div className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-10">
                <p className="w-28 shrink-0 text-xs uppercase text-muted-soft">
                  {t.label}
                </p>
                <p className={`${t.className} text-foreground`}>{t.sample}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- buttons */}
      <Section tone="ivory">
        <SectionHeading
          align="left"
          eyebrow="03 - Buttons"
          title="Six variants, three sizes"
          lead="Pill geometry, uppercase label, restrained hover. Primary is charcoal; gold is used only where a single action must lead."
        />
        <div className="mt-block flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Book a consultation</Button>
            <Button variant="secondary">Our approach</Button>
            <Button variant="gold">Reserve</Button>
            <Button variant="soft">Smile gallery</Button>
            <Button variant="ghost">Contact</Button>
            <Button variant="link">Learn more</Button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>

          <Panel tone="surface" padding="lg" className="bg-surface-dark border-line-dark">
            <p className="text-2xs uppercase tracking-[0.14em] text-on-dark-muted">
              On a dark surface
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Button variant="onDark">Book your visit</Button>
              <Button
                variant="secondary"
                className="border-on-dark-muted text-on-dark hover:bg-ivory-100 hover:text-charcoal-900"
              >
                Call the clinic
              </Button>
            </div>
          </Panel>
        </div>
      </Section>

      {/* ------------------------------------------- spacing, radii, panels */}
      <Section tone="blush">
        <SectionHeading
          align="left"
          eyebrow="04 - Space, shape & surfaces"
          title="One rhythm, one set of corners"
          lead="Named spacing steps drive page rhythm and scale with the viewport. Radii run from a 4px hairline to the pill, plus the arched frame used for photography."
        />

        <div className="mt-block grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <p className="text-xs uppercase text-muted-soft">Spacing scale</p>
            {spacing.map((s) => (
              <div key={s.name} className="flex items-center gap-4">
                <span className="w-28 shrink-0 text-sm text-foreground">{s.name}</span>
                <span className={`${s.className} rounded-xs bg-gold-300`} />
                <span className="text-xs tracking-normal text-muted-soft">{s.note}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-xs uppercase text-muted-soft">Border radius</p>
            <div className="flex flex-wrap gap-4">
              {radii.map((r) => (
                <div key={r.name} className="flex flex-col items-center gap-2">
                  <div
                    className={`${r.className} h-16 w-16 border border-line bg-surface shadow-subtle`}
                  />
                  <span className="text-xs tracking-normal text-muted-soft">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-block grid gap-6 sm:grid-cols-3">
          <Panel tone="surface" padding="md">
            <h4>Panel</h4>
            <p className="mt-2 text-sm">White surface, hairline border, subtle shadow.</p>
          </Panel>
          <Panel tone="cream" padding="md">
            <h4>Panel - cream</h4>
            <p className="mt-2 text-sm">Warmer variant for secondary information.</p>
          </Panel>
          <Panel tone="outline" padding="md">
            <h4>Panel - outline</h4>
            <p className="mt-2 text-sm">Border only, for lists and quiet groupings.</p>
          </Panel>
        </div>

        <div className="mt-block grid items-center gap-8 sm:grid-cols-[minmax(0,18rem)_1fr]">
          <ArchFrame className="aspect-[3/4] w-full" />
          <div className="flex flex-col gap-3">
            <Eyebrow>Signature shape</Eyebrow>
            <h3>The arched frame</h3>
            <p className="max-w-[46ch]">
              Photography sits inside a tall arch, echoing clinic architecture and
              keeping the imagery distinct from generic rounded cards.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
