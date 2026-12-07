import fs from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { createServer } from "vite";

const siteUrl = "https://www.thereelbazar.com";
const fixedRoutes = [
  {
    path: "/",
    title: "TheReelBazar | Video Editing, Social Media Management & Website Development",
    description: "TheReelBazar is a creative studio for video editing, social media management and website development.",
  },
  {
    path: "/about-us",
    title: "About The Reel Bazar | Creative Video & Digital Services",
    description: "Meet The Reel Bazar, a creative team providing video editing, social media management and website development for growing brands and creators.",
  },
  {
    path: "/case-study",
    title: "Portfolio | Video Editing, Social Media Management & Website Development | TheReelBazar",
    description: "Explore TheReelBazar projects in video editing, social media management and website development.",
  },
  {
    path: "/trust",
    title: "Creative Services for Brands & Creators | The Reel Bazar",
    description: "Explore creative production and digital services from The Reel Bazar, supporting creators and brands with video and online content.",
  },
  {
    path: "/faq",
    title: "Video Editing & Creative Services FAQs | The Reel Bazar",
    description: "Find answers about The Reel Bazar services, video editing turnaround times, revisions, file delivery, formats and project pricing.",
  },
  {
    path: "/services",
    title: "Services & Pricing | Video Editing, Social Media Management & Website Development | TheReelBazar",
    description: "Explore TheReelBazar video editing, website development and social media management packages, pricing, and add-ons.",
  },
  {
    path: "/contact",
    title: "Contact The Reel Bazar | Get a Video Editing Quote",
    description: "Contact The Reel Bazar to discuss video editing, social media management or website development. Tell us about your project and request a tailored quote.",
  },
];

const escapeAttribute = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

function upsertHeadTag(html, pattern, tag) {
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
}

function withMetadata(template, route, title, description) {
  let html = template.replace(/<title>[^<]*<\\/title>/i, `<title>${title}</title>`);
  const safeTitle = escapeAttribute(title);
  const safeDescription = escapeAttribute(description);
  const canonical = `${siteUrl}${route === "/" ? "/" : route}`;

  html = upsertHeadTag(
    html,
    /<meta\\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${safeDescription}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\\s+property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\\s+property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${safeDescription}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\\s+property=["']og:type["'][^>]*>/i,
    '<meta property="og:type" content="website" />',
  );
  html = upsertHeadTag(
    html,
    /<meta\\s+property=["']og:url["'][^>]*>/i,
    `<meta property="og:url" content="${canonical}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\\s+name=["']twitter:card["'][^>]*>/i,
    '<meta name="twitter:card" content="summary_large_image" />',
  );
  html = upsertHeadTag(
    html,
    /<link\\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${canonical}" />`,
  );

  return html;
}

const vite = await createServer({
  configFile: path.resolve("vite.config.js"),
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const [{ default: App }, { projects }] = await Promise.all([
    vite.ssrLoadModule("/src/App.jsx"),
    vite.ssrLoadModule("/src/data/projects.js"),
  ]);

  const routes = [
    ...fixedRoutes,
    ...projects.map((project) => ({
      path: `/case-study/${project.slug}`,
      title: `${project.title} | The Reel Bazar Portfolio`,
      description: project.description || `View ${project.title}, a selected creative project by The Reel Bazar.`,
    })),
  ];

  const template = await fs.readFile(path.resolve("dist/index.html"), "utf8");

  for (const route of routes) {
    const appHtml = renderToString(
      React.createElement(
        StaticRouter,
        { location: route.path },
        React.createElement(App),
      ),
    );

    const html = withMetadata(template, route.path, route.title, route.description)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const relativeOutput = route.path === "/"
      ? "index.html"
      : path.join(route.path.slice(1), "index.html");
    const outputPath = path.resolve("dist", relativeOutput);

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, "utf8");
    console.log(`Prerendered ${route.path}`);
  }

  console.log(`Successfully prerendered ${routes.length} routes.`);
} finally {
  await vite.close();
}
