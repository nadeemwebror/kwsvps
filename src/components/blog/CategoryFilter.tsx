import Link from "next/link";
import { WING_CATEGORIES } from "@/lib/wing-categories";

/**
 * Wing filter pills for the /news and /events listings. The wing pages' "View
 * All" buttons land here pre-filtered, and these let you widen back out.
 */
export default function CategoryFilter({
  basePath,
  active,
}: {
  basePath: string;
  /** Category slug currently filtered on, if any */
  active?: string;
}) {
  // min-h-11 rather than padding alone: at text-sm these pills came out 37px
  // tall, under the 44px touch minimum.
  const pill = (isActive: boolean) =>
    `inline-flex items-center min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "border-maroon bg-maroon text-white"
        : "border-maroon/25 bg-light-gray text-charcoal hover:border-maroon hover:bg-maroon hover:text-white"
    }`;

  return (
    <div className="flex flex-wrap gap-3 mb-10">
      <Link href={basePath} className={pill(!active)}>
        All
      </Link>
      {WING_CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`${basePath}?category=${c.slug}`}
          className={pill(active === c.slug)}
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
}
