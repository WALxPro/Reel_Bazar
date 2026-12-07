import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import PageMetadata from "../components/PageMetadata";

const servicePages = {
  "video-editing": {
    eyebrow: "Video editing",
    title: "Video editing",
    accent: "services.",
    description: "Professional video editing for creators, brands and businesses that want polished content without managing the post-production themselves.",
    metaTitle: "Video Editing Services | The Reel Bazar",
    metaDescription: "Get professional video editing for Instagram Reels, TikTok, YouTube Shorts and long-form videos. Explore editing services from The Reel Bazar.",
    intro: "From a single social video to a regular publishing schedule, The Reel Bazar edits footage into clear, well-paced content that fits your voice and brand. We work with your footage, references and goals to shape each edit around the platform and audience.",
    sections: [
      {
        title: "Short-form video editing for social media",
        body: "Make every second count with platform-ready edits for Instagram Reels, TikTok and YouTube Shorts. We shape the opening, remove pauses that interrupt the flow, and use captions and supporting visuals where they help the message land.",
        points: ["Clean cuts and natural pacing", "Readable captions and on-screen text", "Sound design, music and subtle motion graphics", "Vertical exports prepared for social platforms"]
      },
      {
        title: "YouTube and long-form video editing",
        body: "Longer videos need structure as well as clean cuts. We organise the footage, refine the story, improve transitions between sections and add graphics or audio details that support the content without distracting from it.",
        points: ["Talking-head and educational videos", "YouTube videos, interviews and explainers", "Story-led pacing, graphics and lower thirds", "Audio cleanup, colour correction and final exports"]
      },
      {
        title: "An editing workflow built around your content",
        body: "Share your footage, brief and reference links. We agree on the direction, prepare the first edit, collect your feedback and deliver the approved files in the formats you need. Ongoing projects can use a consistent style guide so each new video feels connected to your brand.",
        points: ["A clear brief before editing begins", "Review and revision rounds", "Consistent visual style across recurring videos", "Custom arrangements for batches and ongoing work"]
      }
    ],
    faqs: [
      ["What types of videos do you edit?", "We edit short-form videos for Reels, TikTok and YouTube Shorts, as well as YouTube long-form content, talking-head videos, explainers and promotional videos."],
      ["How long does video editing take?", "Short-form videos are typically delivered within 1–2 days. Long-form projects usually take 3–5 days, depending on the footage, length and complexity."],
      ["Can you follow my existing editing style?", "Yes. Share examples, brand assets and any editing notes. We use those references to guide pacing, captions, graphics and the overall look."]
    ]
  },
  "social-media-management": {
    eyebrow: "Social media",
    title: "Social media management",
    accent: "services.",
    description: "Practical social media support for businesses and creators who need a consistent, well-planned presence across their channels.",
    metaTitle: "Social Media Management Services | The Reel Bazar",
    metaDescription: "Plan, create, schedule and manage social media content with The Reel Bazar. Support for Instagram, Facebook, TikTok, YouTube and LinkedIn.",
    intro: "Good social media takes more than posting whenever there is time. The Reel Bazar helps plan a realistic content schedule, prepare platform-ready creative and keep your brand presence consistent, while you stay focused on running your business.",
    sections: [
      {
        title: "A content plan shaped around your business",
        body: "We start with your audience, offers and goals, then turn them into a practical monthly content calendar. The plan gives each post a purpose and helps your channels communicate with a consistent voice.",
        points: ["Audience and competitor research", "Monthly content calendar and themes", "Captions, hashtags and creative direction", "Platform-specific planning"]
      },
      {
        title: "Content creation, publishing and engagement",
        body: "Bring your content and social channels together with a coordinated workflow. We prepare posts and short-form videos, schedule approved content and support day-to-day community activity according to the agreed package.",
        points: ["Designed posts, stories and short-form videos", "Caption writing and hashtag research", "Posting and scheduling", "Community replies and engagement support"]
      },
      {
        title: "Reporting that helps guide the next month",
        body: "A useful social media report should explain what happened and what to try next. We review the agreed performance measures, highlight content that resonated and use those observations to shape future planning.",
        points: ["Monthly performance report", "Content observations and recommendations", "Competitor and trend review", "Optional paid campaign management, with ad spend separate"]
      }
    ],
    faqs: [
      ["Which platforms can you manage?", "Depending on the package, we can support Instagram, Facebook, TikTok, YouTube and LinkedIn."],
      ["Do you create the posts as well as publish them?", "Yes. Packages can include content planning, post and reel creation, captions, scheduling and reporting. The exact deliverables depend on the selected plan."],
      ["Is advertising spend included?", "No. Any advertising budget is paid directly to the platform and is separate from the management fee."]
    ]
  },
  "website-design-development": {
    eyebrow: "Web design & development",
    title: "Website design",
    accent: "& development.",
    description: "Responsive, thoughtfully designed websites for small businesses, personal brands and growing teams that need a stronger online presence.",
    metaTitle: "Website Design & Development Services | The Reel Bazar",
    metaDescription: "Build a responsive business or portfolio website with The Reel Bazar. Custom design, mobile-friendly development and essential SEO setup.",
    intro: "Your website should explain what you offer, build confidence and make it easy for the right people to take the next step. We design and develop websites around your brand, audience and business goals, from focused landing pages to larger business websites.",
    sections: [
      {
        title: "Website design for small businesses and personal brands",
        body: "We organise the information visitors need, establish a visual direction and design pages that work across desktop and mobile. The result is a clear online home for your services, work and contact details.",
        points: ["Business and service websites", "Personal brand and portfolio websites", "Landing pages for campaigns and offers", "Responsive layouts for mobile, tablet and desktop"]
      },
      {
        title: "Website development with essential SEO foundations",
        body: "A website needs a sound structure as well as a strong visual design. We build responsive pages and include foundational on-page SEO elements so search engines can understand the content and visitors can navigate it easily.",
        points: ["Page titles and meta descriptions", "Logical headings and internal links", "XML sitemap and robots.txt setup", "Performance, mobile usability and contact paths"]
      },
      {
        title: "From first brief to launch",
        body: "We agree on the site goals and page list, develop the design, build the approved pages and test the experience before launch. Domain and hosting costs are separate and are confirmed before the project begins.",
        points: ["Project brief and page structure", "Custom visual design and development", "Contact forms and WhatsApp links where needed", "Pre-launch checks and handover"]
      }
    ],
    faqs: [
      ["What type of websites can you build?", "We can build business websites, service websites, personal brand sites, portfolios, landing pages and selected e-commerce or booking experiences."],
      ["Will my website work on mobile devices?", "Yes. Responsive layouts are part of the website build, with checks across common screen sizes."],
      ["Does the website package include SEO?", "Packages include foundational on-page SEO setup. Ongoing SEO strategy, content production and link building are separate services unless included in a custom scope."]
    ]
  }
};

export default function ServiceLanding() {
  const { slug } = useParams();
  const page = servicePages[slug];

  if (!page) {
    return (
      <section className="rb-section">
        <div className="rb-wrap">
          <h1>Service page not found</h1>
          <p>Explore all services from The Reel Bazar.</p>
          <Link className="rb-button" to="/services">View services</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageMetadata
        title={page.metaTitle}
        description={page.metaDescription}
        structuredData={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "name": page.title.replace(/\\.$/, ""),
              "serviceType": page.eyebrow,
              "description": page.metaDescription,
              "url": `https://www.thereelbazar.com/services/${slug}`,
              "provider": {
                "@type": "Organization",
                "name": "The Reel Bazar",
                "url": "https://www.thereelbazar.com/"
              },
              "areaServed": [
                { "@type": "Country", "name": "United States" },
                { "@type": "Country", "name": "United Kingdom" },
                { "@type": "Country", "name": "Canada" }
              ]
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.thereelbazar.com/" },
                { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.thereelbazar.com/services" },
                { "@type": "ListItem", "position": 3, "name": page.title.replace(/\\.$/, ""), "item": `https://www.thereelbazar.com/services/${slug}` }
              ]
            }
          ]
        }}
      />
      <PageHero eyebrow={page.eyebrow} title={page.title} accent={page.accent} description={page.description} />
      <section className="rb-section">
        <div className="rb-wrap">
          <div className="max-w-4xl">
            <p className="rb-eyebrow">The Reel Bazar · Our approach</p>
            <p className="rb-subtitle">{page.intro}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-10">
            {page.sections.map((section, index) => (
              <article key={section.title} className="grid grid-cols-1 gap-5 border-t border-white/10 pt-8 md:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="rb-eyebrow">0{index + 1} · What we do</p>
                  <h2>{section.title}</h2>
                </div>
                <div>
                  <p className="rb-subtitle">{section.body}</p>
                  <ul className="mt-5 list-disc space-y-2 pl-5">
                    {section.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="rb-section">
        <div className="rb-wrap">
          <p className="rb-eyebrow">A few useful details</p>
          <h2>Frequently asked <em>questions.</em></h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {page.faqs.map(([question, answer]) => (
              <article key={question} className="rounded-2xl border border-white/10 p-6">
                <h3>{question}</h3>
                <p className="mt-3">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {slug === "social-media-management" && (
        <section className="rb-section">
          <div className="rb-wrap">
            <div className="max-w-3xl rounded-2xl border border-white/10 p-7">
              <p className="rb-eyebrow">A useful guide</p>
              <h2>What should social media management <em>include?</em></h2>
              <p className="rb-subtitle mt-3">Understand the planning, content, publishing, engagement and reporting that may be part of a small-business social media package.</p>
              <Link className="rb-button rb-outline mt-6" to="/blog/what-social-media-management-includes">Read the guide ↗</Link>
            </div>
          </div>
        </section>
      )}
      <section className="rb-section">
        <div className="rb-wrap">
          <div className="rounded-3xl border border-white/10 p-8 md:p-12">
            <p className="rb-eyebrow">Ready when you are</p>
            <h2>Let’s talk about your <em>next project.</em></h2>
            <p className="rb-subtitle mt-4">Tell us what you are working on and we’ll help you find the right scope.</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link className="rb-button rb-glow" to="/contact">Request a quote ↗</Link>
              <Link className="rb-button rb-outline" to="/services">Compare services & pricing</Link>
              <Link className="rb-button rb-outline" to="/case-study">View our work</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
