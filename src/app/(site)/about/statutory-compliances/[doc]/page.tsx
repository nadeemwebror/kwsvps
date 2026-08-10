import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Download, FileText } from "lucide-react";
import {
  STATUTORY_DOCUMENTS,
  getStatutoryDocument,
} from "@/lib/statutory-documents";

/*
 * A single statutory document — the scans the school publishes for it, in
 * order. Most are one page; the Mandatory Public Disclosure runs to eighteen.
 *
 * Static: the documents change a few times a year and are the same for every
 * visitor, so every one is built at compile time.
 */

export function generateStaticParams() {
  return STATUTORY_DOCUMENTS.map((doc) => ({ doc: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const { doc } = await params;
  const document = getStatutoryDocument(doc);
  if (!document) return { title: "Document not found" };
  return {
    title: document.title,
    description: `${document.title} — statutory disclosure published by Khaitan World School.`,
  };
}

const isPdf = (file: string) => file.toLowerCase().endsWith(".pdf");

export default async function StatutoryDocumentPage({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const { doc } = await params;
  const document = getStatutoryDocument(doc);
  /* Old /docs/<slug> links redirect in here, and WordPress had a couple this
     site does not carry — the index lists everything, so it is a better
     landing than a 404. */
  if (!document) redirect("/about/statutory-compliances");

  const pages = document.files.length;

  return (
    <>
      {/* Header — the page is a document viewer, so it stays a plain band
          rather than competing with the scans for attention. */}
      <section className="bg-light-gray pt-32 pb-10">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/about/statutory-compliances"
            className="inline-flex items-center gap-2 text-maroon text-sm font-semibold hover:underline underline-offset-4"
          >
            <ArrowLeft size={16} />
            Statutory Compliances
          </Link>
          <h1 className="font-heading text-charcoal text-3xl md:text-4xl font-bold tracking-tight mt-4">
            {document.title}
          </h1>
          <p className="text-warm-gray mt-3">
            {pages === 1 ? "1 page" : `${pages} pages`} · Published by Khaitan
            World School for public inspection
          </p>
        </div>
      </section>

      {/* The scans themselves */}
      <section className="bg-[#faf7f2] py-10 md:py-12">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          {document.files.map((file, i) =>
            isPdf(file) ? (
              /* A real PDF among the scans — embedded, with a link out for
                 browsers and phones that will not render one inline. */
              <figure key={file} className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
                <object
                  data={file}
                  type="application/pdf"
                  className="w-full h-[80vh] min-h-[420px]"
                >
                  <div className="flex flex-col items-center gap-3 p-10 text-center">
                    <FileText size={36} className="text-maroon" />
                    <p className="text-warm-gray">
                      Your browser cannot display this PDF inline.
                    </p>
                    <a
                      href={file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-maroon text-white text-sm font-bold tracking-widest uppercase px-6 py-3 hover:bg-maroon-dark transition-colors"
                    >
                      Open PDF
                    </a>
                  </div>
                </object>
              </figure>
            ) : (
              <figure
                key={file}
                className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden"
              >
                {/* Scans are portrait certificates of varying size, so height is
                    left to the image and only the width is pinned. */}
                <Image
                  src={file}
                  alt={
                    pages === 1
                      ? document.title
                      : `${document.title} — page ${i + 1} of ${pages}`
                  }
                  width={1200}
                  height={1700}
                  sizes="(max-width: 896px) 100vw, 896px"
                  priority={i === 0}
                  className="w-full h-auto"
                />
                {pages > 1 && (
                  <figcaption className="text-warm-gray text-sm text-center py-3 border-t border-gray-100">
                    Page {i + 1} of {pages}
                  </figcaption>
                )}
              </figure>
            )
          )}

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={document.files[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-maroon text-maroon text-sm font-bold tracking-widest uppercase px-6 py-3 hover:bg-maroon hover:text-white transition-colors"
            >
              <Download size={18} />
              Open original
            </a>
            <Link
              href="/about/statutory-compliances"
              className="inline-flex items-center gap-2 text-warm-gray text-sm font-semibold hover:text-maroon transition-colors px-2 py-3"
            >
              <ArrowLeft size={16} />
              All documents
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
