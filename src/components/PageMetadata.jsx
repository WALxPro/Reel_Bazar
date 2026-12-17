import { useContext, useEffect } from "react";
import MetadataContext from "../context/MetadataContext";

export default function PageMetadata({ title, description, structuredData }) {
  const metadataContext = useContext(MetadataContext);
  const structuredDataJson = structuredData ? JSON.stringify(structuredData) : "";

  // During static rendering, collect page metadata for the HTML document head.
  if (metadataContext) {
    metadataContext.current = { title, description, structuredData };
  }

  useEffect(() => {
    document.title = title;

    const setMetaContent = (selector, content, attribute = "content") => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        const [key, value] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1);
        element.setAttribute(key, value);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, content);
    };

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Every route should declare its own canonical URL. Ignore query parameters
    // such as preselected contact-form plans so they do not create duplicate URLs.
    const canonicalUrl = new URL(
      window.location.pathname,
      "https://www.thereelbazar.com"
    ).toString();

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);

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
