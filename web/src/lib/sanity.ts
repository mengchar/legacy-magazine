/**
 * Sanity connection for the website. Read-only, published content only.
 *
 * Project ID and dataset are public values (they appear in every image URL),
 * so they have defaults here and need no secret setup on the host. Override
 * them with PUBLIC_SANITY_PROJECT_ID / PUBLIC_SANITY_DATASET if needed.
 */
import { createClient } from '@sanity/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? 'pns2r1fr',
  dataset: import.meta.env.PUBLIC_SANITY_DATASET ?? 'production',
  // Pinned on purpose: a fixed date keeps query behavior stable.
  apiVersion: '2026-11-24',
  // The site is built once per publish, so read straight from the API
  // (always fresh) rather than the CDN cache.
  useCdn: false,
  perspective: 'published',
});

const builder = createImageUrlBuilder(sanityClient);

/** Widths generated for responsive images. */
const WIDTHS = [480, 800, 1200, 1600, 2400];

/**
 * Builds responsive image attributes from a Sanity image. Uses the editor's
 * crop and focal point, and serves modern formats (WebP/AVIF) where supported.
 */
export function imageAttributes(source: SanityImageSource, aspectRatio?: number) {
  const url = (w: number) => {
    let b = builder.image(source).width(w).auto('format').quality(80);
    if (aspectRatio) b = b.height(Math.round(w / aspectRatio)).fit('crop');
    return b.url();
  };
  return {
    src: url(1200),
    srcset: WIDTHS.map((w) => `${url(w)} ${w}w`).join(', '),
  };
}
