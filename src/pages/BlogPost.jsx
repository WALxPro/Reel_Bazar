import { Link, useParams } from "react-router-dom";
import PageMetadata from "../components/PageMetadata";
import blogPosts from "../data/blogPosts";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="rb-section">
        <div className="rb-wrap">
          <h1>Article not found</h1>
          <p>Browse the latest guides from The Reel Bazar.</p>
          <Link className="rb-button" to="/blog">View all articles</Link>
        </div>
      </section>
    );
  }

  const articleUrl = `https://www.thereelbazar.com/blog/${post.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.metaDescription,
        "articleSection": post.category,
        "inLanguage": "en",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": articleUrl
        },
        "url": articleUrl,
        "author": {
          "@type": "Organization",
          "name": "The Reel Bazar",
          "url": "https://www.thereelbazar.com/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "The Reel Bazar",
          "url": "https://www.thereelbazar.com/"
        },
        "isPartOf": {
          "@type": "Blog",
          "name": "The Reel Bazar Insights",
          "url": "https://www.thereelbazar.com/blog"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.thereelbazar.com/" },
          { "@type": "ListItem", "position": 2, "name": "Insights", "item": "https://www.thereelbazar.com/blog" },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": articleUrl }
        ]
      }
    ]
  };

  return (
    <>
      <PageMetadata title={post.metaTitle} description={post.metaDescription} structuredData={structuredData} />
      <article className="rb-section">
        <div className="rb-wrap">
          <div className="mx-auto max-w-3xl">
            <Link className="text-sm font-semibold text-yellow-300 hover:underline" to="/blog">← All articles</Link>
            <p className="rb-eyebrow mt-8">{post.category} · {post.readTime}</p>
            <h1 className="text-4xl leading-tight md:text-6xl">{post.title}</h1>
            <p className="rb-subtitle mt-6">{post.intro}</p>
            <div className="mt-10 space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-4 text-2xl md:text-3xl">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mb-4 leading-8 text-white/80">{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="my-5 list-disc space-y-2 pl-6 text-white/80">
                      {section.bullets.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            {post.relatedLinks?.length > 0 && (
              <aside className="mt-12 rounded-2xl border border-white/10 p-6" aria-label="Related services">
                <h2 className="text-xl font-semibold">Related services</h2>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {post.relatedLinks.map((item) => (
                    <li key={item.to}>
                      <Link className="font-semibold text-yellow-300 hover:underline" to={item.to}>{item.label} ↗</Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="leading-8 text-white/80">{post.conclusion}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link className="rb-button" to={post.serviceLink.to}>{post.serviceLink.label} ↗</Link>
                <Link className="rb-button rb-outline" to="/contact">Discuss a project</Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
