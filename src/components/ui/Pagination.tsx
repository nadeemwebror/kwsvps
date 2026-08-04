import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  basePath: string; // e.g. "/news" or "/admin"
}

/** Build a windowed list of page numbers with gaps marked as "…". */
function pageWindow(page: number, totalPages: number): (number | "…")[] {
  const out: (number | "…")[] = [];
  const push = (n: number) => out.push(n);
  const window = 1; // pages on each side of current

  for (let n = 1; n <= totalPages; n++) {
    if (n === 1 || n === totalPages || (n >= page - window && n <= page + window)) {
      push(n);
    } else if (out[out.length - 1] !== "…") {
      out.push("…");
    }
  }
  return out;
}

export default function Pagination({ page, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  // basePath may already carry a query (e.g. "/news?category=junior-school"),
  // so pick the separator rather than always appending "?".
  const sep = basePath.includes("?") ? "&" : "?";
  const href = (n: number) => (n <= 1 ? basePath : `${basePath}${sep}page=${n}`);
  const pages = pageWindow(page, totalPages);

  // 44px square minimum — these were 40px, and they are the one control on a
  // listing page that has to be hit accurately.
  const baseBtn =
    "inline-flex items-center justify-center min-w-11 h-11 px-3 rounded-xl text-sm font-medium transition-colors";

  return (
    <nav
      aria-label="Pagination"
      /* Wraps rather than overflowing: a long run of page numbers plus both
         arrows does not fit on one line at 320px. */
      className="flex flex-wrap items-center justify-center gap-1.5 mt-12"
    >
      {page > 1 ? (
        <Link href={href(page - 1)} aria-label="Previous page" className={`${baseBtn} border border-gray-200 text-charcoal hover:bg-light-gray`}>
          <ChevronLeft size={16} />
        </Link>
      ) : (
        <span className={`${baseBtn} border border-gray-100 text-gray-300 cursor-not-allowed`}>
          <ChevronLeft size={16} />
        </span>
      )}

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className={`${baseBtn} text-warm-gray`}>
            …
          </span>
        ) : p === page ? (
          <span key={p} aria-current="page" className={`${baseBtn} bg-maroon text-white`}>
            {p}
          </span>
        ) : (
          <Link key={p} href={href(p)} className={`${baseBtn} border border-gray-200 text-charcoal hover:bg-light-gray`}>
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={href(page + 1)} aria-label="Next page" className={`${baseBtn} border border-gray-200 text-charcoal hover:bg-light-gray`}>
          <ChevronRight size={16} />
        </Link>
      ) : (
        <span className={`${baseBtn} border border-gray-100 text-gray-300 cursor-not-allowed`}>
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}
