import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Pricing from "../components/Pricing";
import PageMetadata from "../components/PageMetadata";

const tabs = [
  { id: "video", label: "V1 · Video editing" },
  { id: "website", label: "W1 · Websites" },
  { id: "social", label: "S1 · Social media" },
];

const Services = () => {
  const [active, setActive] = useState("video");

  return (
    <>
      <PageMetadata
        title="Video Editing & Digital Services | The Reel Bazar"
        description="Compare video editing, social media management and website design packages from The Reel Bazar. Find the right creative support for your brand."
      />
      <PageHero
        eyebrow="Services & pricing"
        title="Creative support for"
        accent="what’s next."
        description="Explore professional video editing, social media management and website design and development. Choose a service or bring all three together."
      />
      <section className="rb-section">
        <div className="rb-wrap">
          <div className="rb-service-overview-grid">
            <article>
              <h2 className="rb-service-overview-title">Video editing</h2>
              <p>Editing for short-form social content, YouTube videos, explainers and ongoing creator workflows.</p>
              <Link to="/services/video-editing">Explore video editing ↗</Link>
            </article>
            <article>
              <h2 className="rb-service-overview-title">Podcast-to-Shorts editing</h2>
              <p>Turn full podcast episodes and interviews into short vertical clips for Reels, TikTok and YouTube Shorts.</p>
              <Link to="/services/podcast-to-shorts-editing">Explore podcast editing ↗</Link>
            </article>
            <article>
              <h2 className="rb-service-overview-title">Social media management</h2>
              <p>Content planning, creative production, publishing and engagement support for your social channels.</p>
              <Link to="/services/social-media-management">Explore social media support ↗</Link>
            </article>
            <article>
              <h2 className="rb-service-overview-title">Website design &amp; development</h2>
              <p>Responsive business and personal brand websites with clear page structure and essential SEO setup.</p>
              <Link to="/services/website-design-development">Explore website services ↗</Link>
            </article>
          </div>
        </div>
      </section>
      <nav className="rb-service-jumps rb-wrap" aria-label="Choose a service">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`rb-button rb-outline${active === tab.id ? " is-active" : ""}`}
            aria-pressed={active === tab.id}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <Pricing active={active} />
    </>
  );
};

export default Services;
