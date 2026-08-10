/**
 * The photo in a page hero.
 *
 * It fills the hero at every size — the shape of the hero is what changes. From
 * md up that is the full-height panel it has always been. Below md the hero is
 * square rather than the roughly 1:2 a phone screen gives you, which is the
 * point: a landscape photo scaled to fill a 1:2 box shows about a quarter of
 * its width and slices whoever is standing at either edge, where the same photo
 * in a square shows about half and usually keeps them whole.
 *
 * The hero's own classes set that shape; this just covers whatever box it gets.
 */
export default function HeroBackground({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  /** Extra classes on the image — positioning and fit are already set. */
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      // The hero is the LCP element on every page that has one.
      fetchPriority="high"
      decoding="async"
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
    />
  );
}
