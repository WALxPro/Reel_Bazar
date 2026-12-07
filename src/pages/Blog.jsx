import { Link } from "react-router-dom";
import PageMetadata from "../components/PageMetadata";
import blogPosts from "../data/blogPosts";

export default function Blog() {
  return (
    <>
      <PageMetadata
        title="Creative & Digital Insights | The Reel Bazar"
        description="Practical guides on video editing, social media content and website planning from The Reel Bazar. Explore ideas for creators, brands and small businesses."
      />
      <section className="rb-page-hero">
        <div className="rb-page-hero__lanes" aria-hidden="true" />
        <div className="rb-page-hero__glow rb-page-hero__glow--red" aria-hidden="true" />
        <div className="rb-page-hero__inner rb-wrap">
          <span>Ideas for better digital work</span>
          <h1>Notes for the <em>next frame.</em></h1>
          <p>Practical guidance on video editing, social media and websites for creators, brands and growing businesses.</p>
        </div>
      </section>
      <section className="rb-section">
        <div className="rb-wrap">
          <p className="rb-eyebrow">The journal</p>
          <h2>Useful reads. <em>Clear answers.</em></h2>
          <p className="rb-subtitle">Straightforward guides to help you plan content, choose creative support and make better digital decisions.</p>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <p className="rb-eyebrow">{post.category} · {post.readTime}</p>
                <h2 className="text-2xl leading-tight">{post.title}</h2>
                <p className="my-5 flex-1 text-white/75">{post.excerpt}</p>
                <Link className="rb-button rb-outline self-start" to={`/blog/${post.slug}`}>Read article ↗</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
