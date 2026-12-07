import { Link } from "react-router-dom";
import { Reveal } from "./Motion";

const services = [
  {
    code: "V1 · Video",
    title: "Video Editing",
    color: "#ff3d1f",
    description: "Professional editing for Reels, Shorts, TikTok and YouTube videos, shaped around your content and audience.",
    features: ["Reels, Shorts & TikTok edits", "YouTube long-form videos", "Captions, motion graphics & sound design"],
    href: "/services/video-editing",
  },
  {
    code: "S1 · Social",
    title: "Social Media Management",
    color: "#ffd23f",
    description: "A consistent social presence with content planning, creative, publishing and engagement support.",
    features: ["Content calendar & strategy", "Posts, reels, captions & hashtags", "Scheduling, engagement & reporting"],
    href: "/services/social-media-management",
  },
  {
    code: "W1 · Web",
    title: "Website Design & Development",
    color: "#32d6c0",
    description: "Responsive business, personal brand and portfolio websites with essential SEO foundations.",
    features: ["Business & portfolio websites", "Mobile-friendly design", "On-page SEO setup & contact paths"],
    href: "/services/website-design-development",
  },
];

export default function ServicesContent() {
  return (
    <section className="rb-section" id="services">
      <div className="rb-wrap">
        <Reveal variant="heading">
          <p className="rb-eyebrow">V1 · S1 · W1 — Tracks</p>
          <h2>Three skills. <em>One</em> creative team.</h2>
          <p className="rb-subtitle">Video editing, social media management and website development from one team, with each service shaped around your brand and goals.</p>
        </Reveal>
        <div className="rb-service-grid">
          {services.map((service, index) => (
            <Reveal key={service.title} variant="card">
              <article className="rb-service-card" style={{ "--accent": service.color }}>
                <p className="rb-card-strip"><span>{service.code}</span><span>{String(index + 1).padStart(2, "0")}</span></p>
                <div className="rb-service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <Link className="rb-button" to={service.href}>Explore service ↗</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
