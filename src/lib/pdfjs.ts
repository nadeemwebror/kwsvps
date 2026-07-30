import type * as PdfjsLib from "pdfjs-dist";

/**
 * pdf.js is heavy (~1.2 MB of worker on top of the library), so it is only
 * pulled in the first time a component actually needs to draw a PDF, and the
 * same promise is shared by every thumbnail and viewer on the page.
 *
 * The worker file lives in /public and is refreshed by `npm run pdf:worker`
 * (wired into prebuild) so it can never drift from the installed version.
 */
let pdfjsPromise: Promise<typeof PdfjsLib> | null = null;

export function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist").then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      return pdfjs;
    });
  }
  return pdfjsPromise;
}

/** Cap the render scale on retina screens — 2x is sharp, 3x just burns memory. */
export const renderRatio = () =>
  typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, 2);
