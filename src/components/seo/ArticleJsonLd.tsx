import { SCHOOL_NAME } from "@/lib/constants";

interface ArticleJsonLdProps {
  type: "BlogPosting" | "NewsArticle";
  url: string;
  headline: string;
  description?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  siteUrl: string;
}

export default function ArticleJsonLd({
  type,
  url,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  siteUrl,
}: ArticleJsonLdProps) {
  const json = {
    "@context": "https://schema.org",
    "@type": type,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline,
    description,
    image: image ? [image] : undefined,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@type": "Person", name: authorName ?? SCHOOL_NAME },
    publisher: {
      "@type": "Organization",
      name: SCHOOL_NAME,
      logo: { "@type": "ImageObject", url: `${siteUrl}/kw_fevicon.jpeg` },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
