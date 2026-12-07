import { useEffect } from "react";

export default function PageMetadata({ title, description, structuredData }) {
  const structuredDataJson = structuredData ? JSON.stringify(structuredData) : "";

  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      throw new Error('Missing required meta[name="description"] element.');
    }
    meta.setAttribute("content", description);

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
  }, [title, description, structuredDataJson]);

  return null;
}
