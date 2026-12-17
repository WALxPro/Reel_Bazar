import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.join(root, "dist");
const template = await fs.readFile(path.join(distDir, "index.html"), "utf8");
const sitemap = await fs.readFile(path.join(root, "public", "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/www\\.thereelbazar\\.com(\/[^<]*)?<\/loc>/g)]
  .map((match) => match[1] || "/");

if (!routes.includes("/")) routes.unshift("/");
if (routes.length !== 35) {
  throw new Error(`Expected 35 sitemap routes, found ${routes.length}. Refusing to prerender an incomplete route set.`);
}

const serverEntry = await import(pathToFileURL(path.join(distDir, "server", "entry-server.js")).href);
const escapeHtml = (value = "") => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const metaTag = (key, value, attribute = "name") => value
  ? `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`
  : "";

for (const route of routes) {
  const { html, metadata } = serverEntry.render(route);
  if (!metadata?.title || !metadata?.description) {
    throw new Error(`Missing page metadata for route: ${route}`);
  }

  const canonical = new URL(route, "https://www.thereelbazar.com").toString();
  let document = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  document = document
    .replace(/<title>[\\s\\S]*?<\\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/<meta\\s+name="description"[^>]*>/i, metaTag("description", metadata.description))
    .replace(/<link\\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta\\s+property="og:title"[^>]*>/i, metaTag("og:title", metadata.title, "property"))
    .replace(/<meta\\s+property="og:description"[^>]*>/i, metaTag("og:description", metadata.description, "property"))
    .replace(/<meta\\s+property="og:url"[^>]*>/i, metaTag("og:url", canonical, "property"))
    .replace(/<meta\\s+name="twitter:title"[^>]*>/i, metaTag("twitter:title", metadata.title))
    .replace(/<meta\\s+name="twitter:description"[^>]*>/i, metaTag("twitter:description", metadata.description));

  if (metadata.structuredData) {
    const json = JSON.stringify(metadata.structuredData).replaceAll("<", "\\u003c");
    document = document.replace("</head>", `<script type="application/ld+json" data-page-structured-data="true">${json}</script>\\n  </head>`);
  }

  const outputDir = route === "/" ? distDir : path.join(distDir, route.replace(/^\\//, ""));
  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(path.join(outputDir, "index.html"), document, "utf8");
}

console.log(`Prerendered ${routes.length} routes with route-specific metadata.`);
