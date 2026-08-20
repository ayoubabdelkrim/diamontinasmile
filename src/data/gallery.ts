/**
 * Gallery layout and image sources — everything here is language-neutral.
 * The translated title / description / alt text lives in the dictionaries,
 * matched to these entries by `id`.
 *
 * REPLACING THE PHOTOGRAPHY
 * -------------------------
 * The five files in `public/images/gallery/` are placeholders taken from the
 * clinic's existing photo set. To swap one in, drop the new file at the same
 * path and adjust `focus` if the subject does not sit near the centre. To add
 * an entry, append it here and add the matching copy to all three
 * dictionaries — TypeScript will not let you forget one.
 */

export const galleryCategories = [
  "smile",
  "esthetique",
  "cabinet",
  "jewelry",
  "lips",
] as const;

export type GalleryCategoryId = (typeof galleryCategories)[number];

export interface GalleryImage {
  id: string;
  category: GalleryCategoryId;
  src: string;
  /** CSS object-position, so a new photo can be recentred without new markup. */
  focus: string;
  /** Aspect ratio below `lg`, where the editorial grid collapses. */
  aspect: string;
  /** Placement inside the 12-column editorial grid from `lg` up. */
  span: string;
  /** Rendered width hint, used for `sizes`. */
  sizes: string;
}

/**
 * The desktop composition (12 columns, 3 rows):
 *
 *   ┌───────────────┬───────┬───────┐
 *   │               │       │       │
 *   │    smile-01   │veneers│clinic │
 *   │   (featured)  │       │       │
 *   ├───────────────┼───────┼───────┤
 *   │               │smile-2│whiten │
 *   └───────────────┴───────┴───────┘
 *
 * Order matters: the grid auto-places these in sequence.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "smile-01",
    category: "smile",
    src: "/images/gallery/smile-01.jpg",
    focus: "58% 50%",
    aspect: "aspect-[4/5] sm:aspect-[16/10]",
    span: "sm:col-span-2 lg:col-span-6 lg:row-span-3",
    sizes: "(min-width: 1024px) 52rem, (min-width: 640px) 100vw, 160vw",
  },
  {
    id: "veneers-01",
    category: "esthetique",
    src: "/images/gallery/veneers-01.jpg",
    focus: "55% 38%",
    aspect: "aspect-[4/5]",
    span: "lg:col-span-3 lg:row-span-2",
    sizes: "(min-width: 1024px) 31rem, (min-width: 640px) 75vw, 160vw",
  },
  {
    id: "clinic-01",
    category: "cabinet",
    src: "/images/gallery/clinic-01.jpg",
    focus: "50% 45%",
    aspect: "aspect-[4/3] sm:aspect-[4/5]",
    span: "lg:col-span-3 lg:row-span-2",
    sizes: "(min-width: 1024px) 31rem, (min-width: 640px) 75vw, 110vw",
  },
  {
    id: "smile-02",
    category: "smile",
    src: "/images/gallery/smile-02.jpg",
    focus: "62% 55%",
    aspect: "aspect-[4/3] sm:aspect-[4/5]",
    span: "lg:col-span-3 lg:row-span-1",
    sizes: "(min-width: 1024px) 31rem, (min-width: 640px) 75vw, 110vw",
  },
  {
    id: "whitening-01",
    category: "esthetique",
    src: "/images/gallery/whitening-01.jpg",
    focus: "45% 55%",
    aspect: "aspect-[4/3] sm:aspect-[4/5]",
    span: "lg:col-span-3 lg:row-span-1",
    sizes: "(min-width: 1024px) 31rem, (min-width: 640px) 75vw, 110vw",
  },
];
