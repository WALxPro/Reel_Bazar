import { useEffect } from "react";

export default function PageMetadata({ title, description, structuredData, canonicalUrl }) {
  const structuredDataJson = structuredData ? JSON.stringify(structuredData) : "";

  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      throw new Error('Missing required meta[name="description"] element.');
    }
    meta.setAttribute("content", description);

    // Only override the document-level canonical when a page supplies its own URL.
    // This keeps the homepage default intact while allowing route-specific canonicals.
    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", canonicalUrl);
    }

    const existingScript = document.querySelector('script[data-page-structured-data]');
    existingScript?.remove();

    if (structuredDataJson) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.pageStructuredData = "true";
      script.textContent = structuredDataJson;
      document.head.appendChild(script);
    }

    return () => {
      document.querySelector('script[data-page-structured-data]')?.remove();
    };
  }, [title, description, structuredDataJson, canonicalUrl]);

  return null;
}
