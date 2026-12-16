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
    title: "Video Editing & Creative Services | The Reel Bazar",
    description:
      "Professional video editing, social media management and website design for creators and brands. Explore The Reel Bazar services and portfolio.",
  },
  {
    path: "/about-us",
    title: "About The Reel Bazar | Creative Video & Digital Services",
    description:
      "Meet The Reel Bazar, a creative team providing video editing, social media management and website development for growing brands and creators.",
  },
  {
    path: "/case-study",
    title: "Video Editing Portfolio | The Reel Bazar",
    description:
      "Explore video editing samples from The Reel Bazar, including short-form social videos, YouTube edits and animated explainers. Learn how we approach pacing, storytelling, captions and sound design.",
  },
  {
    path: "/trust",
    title: "Our Approach to Creative Projects | The Reel Bazar",
    description:
      "Learn how The Reel Bazar approaches video editing and digital projects through clear communication, tailored creative work and defined deliverables.",
  },
  {
    path: "/faq",
    title: "Video Editing & Creative Services FAQs | The Reel Bazar",
    description:
      "Find answers about The Reel Bazar services, video editing turnaround times, revisions, file delivery, formats and project pricing.",
  },
  {
    path: "/services",
    title: "Video Editing & Digital Services | The Reel Bazar",
    description:
      "Compare video editing, social media management and website design packages from The Reel Bazar. Find the right creative support for your brand.",
  },
  {
    path: "/contact",
    title: "Contact The Reel Bazar | Get a Video Editing Quote",
    description:
      "Contact The Reel Bazar to discuss video editing, social media management or website development. Tell us about your project and request a tailored quote.",
  },
];

const escapeAttribute = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

function upsertHeadTag(html, pattern, tag) {
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
}

function withMetadata(template, route) {
  const title = escapeAttribute(route.title);
  const description = escapeAttribute(route.description);
  const canonical = `${siteUrl}${route.path === "/" ? "/" : route.path}`;

  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);

  html = upsertHeadTag(
    html,
    /<meta\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${description}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${title}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${description}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property=["']og:type["'][^>]*>/i,
    '<meta property="og:type" content="website" />',
  );
  html = upsertHeadTag(
    html,
    /<meta\s+property=["']og:url["'][^>]*>/i,
    `<meta property="og:url" content="${canonical}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\s+name=["']twitter:title["'][^>]*>/i,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = upsertHeadTag(
    html,
    /<meta\s+name=["']twitter:description["'][^>]*>/i,
    `<meta name="twitter:description" content="${description}" />`,
  );
  html = upsertHeadTag(
    html,
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${canonical}" />`,
  );

  if (route.structuredData) {
    const json = JSON.stringify(route.structuredData).replaceAll("<", "\\u003c");
    html = html.replace(
      "</head>",
      `  <script type="application/ld+json">${json}</script>\n  </head>`,
    );
  }

  return html;
}

const vite = await createServer({
  configFile: path.resolve("vite.config.js"),
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const [{ default: App }, { projects }, { default: blogPosts }, { servicePages }] =
    await Promise.all([
      vite.ssrLoadModule("/src/App.jsx"),
      vite.ssrLoadModule("/src/data/projects.js"),
      vite.ssrLoadModule("/src/data/blogPosts.js"),
      vite.ssrLoadModule("/src/pages/ServiceLanding.jsx"),
    ]);

  const serviceRoutes = Object.entries(servicePages).map(([slug, service]) => {
    const routePath = `/services/${slug}`;
    const url = `${siteUrl}${routePath}`;

    return {
      path: routePath,
      title: service.metaTitle,
      description: service.metaDescription,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.eyebrow,
        serviceType: service.eyebrow,
        description: service.metaDescription,
        url,
        provider: {
          "@type": "Organization",
          name: "The Reel Bazar",
          url: `${siteUrl}/`,
        },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
        ],
      },
    };
  });

  const blogRoutes = blogPosts.map((post) => {
    const routePath = `/blog/${post.slug}`;
    const url = `${siteUrl}${routePath}`;

    return {
      path: routePath,
      title: post.metaTitle,
      description: post.metaDescription,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        articleSection: post.category,
        inLanguage: "en",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        author: {
          "@type": "Organization",
          name: "The Reel Bazar",
          url: `${siteUrl}/`,
        },
        publisher: {
          "@type": "Organization",
          name: "The Reel Bazar",
          url: `${siteUrl}/`,
        },
        isPartOf: {
          "@type": "Blog",
          name: "The Reel Bazar Insights",
          url: `${siteUrl}/blog`,
        },
      },
    };
  });

  const projectRoutes = projects.map((project) => ({
    path: `/case-study/${project.slug}`,
    title: `${project.title} | The Reel Bazar Portfolio`,
    description:
      project.description ||
      `View ${project.title}, a selected creative project by The Reel Bazar.`,
  }));

  const routesByPath = new Map(
    [...fixedRoutes, ...serviceRoutes, ...blogRoutes, ...projectRoutes].map((route) => [
      route.path,
      route,
    ]),
  );
  const routes = [...routesByPath.values()];

  const template = await fs.readFile(path.resolve("dist/index.html"), "utf8");
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Expected the Vite HTML template to contain <div id="root"></div>.');
  }

  for (const route of routes) {
    if (!route.path.startsWith("/") || route.path.includes("..")) {
      throw new Error(`Refusing to prerender an unsafe route path: ${route.path}`);
    }

    const appHtml = renderToString(
      React.createElement(
        StaticRouter,
        { location: route.path },
        React.createElement(App),
      ),
    );

    const html = withMetadata(template, route).replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );

    const relativeOutput =
      route.path === "/" ? "index.html" : path.join(route.path.slice(1), "index.html");
    const outputPath = path.resolve("dist", relativeOutput);

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, "utf8");
    console.log(`Prerendered ${route.path}`);
  }

  console.log(`Successfully prerendered ${routes.length} public routes.`);
} finally {
  await vite.close();
}
