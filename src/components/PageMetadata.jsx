import { useEffect } from "react";

export default function PageMetadata({ title, description, structuredData }) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      throw new Error('Missing required meta[name="description"] element.');
    }
    meta.setAttribute("content", description);

    const existingScript = document.querySelector('script[data-page-structured-data]');
    existingScript?.remove();

    if (structuredData) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.pageStructuredData = "true";
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      document.querySelector('script[data-page-structured-data]')?.remove();
    };
  }, [title, description, structuredData]);

  return null;
}
