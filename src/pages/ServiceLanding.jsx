import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import PageMetadata from "../components/PageMetadata";

const servicePages = {
  "video-editing": {
    eyebrow: "Video editing",
    title: "Video editing",
    accent: "services.",
    description: "Professional video editing for creators, brands and businesses that want polished content without managing the post-production themselves.",
    metaTitle: "Professional Video Editing Services | The Reel Bazar",
    metaDescription: "Work with a remote video editing team for Instagram Reels, TikTok, YouTube Shorts and YouTube videos. Get polished edits from The Reel Bazar.",
    intro: "The Reel Bazar provides remote video editing for creators, personal brands and businesses, including clients in the USA, UK and Canada. Send your footage, brief and reference links; our editors shape each video around your voice, audience and publishing goals.",
    sections: [
      {
        title: "Short-form video editing for social media",
        body: "Turn raw footage into engaging vertical content with short-form video editing for Instagram Reels, TikTok and YouTube Shorts. We refine the hook and pacing, remove distracting pauses, and add captions, sound design and supporting visuals that help the message land.",
        points: ["Clean cuts and natural pacing", "Readable captions and on-screen text", "Sound design, music and subtle motion graphics", "Vertical exports prepared for social platforms"]
      },
      {
        title: "YouTube and long-form video editing",
        body: "Our YouTube video editing service focuses on clear storytelling as well as clean cuts. We organise footage, tighten the narrative, refine transitions and add B-roll, motion graphics or audio details where they support the subject.",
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
      ["How long does video editing take?", "Short-form videos are typically delivered within 1–2 days. Long-form projects usually take 3–5 days, depending on the footage, length and complexity. We confirm the turnaround before a project starts."],
      ["Can you follow my existing editing style?", "Yes. Share examples, brand assets and any editing notes. We use those references to guide pacing, captions, graphics and the overall look."]
    ]
  },
  "youtube-video-editing": {
    eyebrow: "YouTube video editing",
    title: "YouTube video",
    accent: "editing services.",
    description: "Thoughtful long-form editing for creators and brands who want clear storytelling, a consistent channel style and videos that are ready to publish.",
    metaTitle: "YouTube Video Editing Services | The Reel Bazar",
    metaDescription: "Get professional YouTube video editing for talking-head videos, tutorials, interviews and creator content. Story-led editing from The Reel Bazar.",
    intro: "The Reel Bazar works with creators, experts and businesses who publish on YouTube and need dependable post-production support. Share your footage, outline and references; our team shapes the material into a polished video while keeping your voice and subject at the centre.",
    sections: [
      {
        title: "Long-form editing built around the story",
        body: "A strong YouTube edit should make the subject easy to follow. We organise footage, tighten sections that lose momentum and build a clear flow without forcing unnecessary effects or an over-edited style.",
        points: ["Talking-head and educational videos", "Interviews, commentary and explainers", "Clean cuts, pacing and story structure", "B-roll and supporting visuals where useful"]
      },
      {
        title: "Graphics, sound and finishing",
        body: "The finishing details should support the information on screen. We use graphics, audio treatment and colour adjustments to make the final video feel cohesive and comfortable to watch.",
        points: ["Titles, lower thirds and motion graphics", "Audio balancing and sound design", "Colour correction and consistent visuals", "Export settings prepared for YouTube"]
      },
      {
        title: "A manageable process for regular uploads",
        body: "You do not need to prepare a cut-by-cut edit. Share the source footage, a short brief and any style references; we review the material, agree on the scope and schedule, then send a first cut for your feedback before preparing the final export.",
        points: ["Source footage, a short brief and optional reference videos", "Our team reviews the material and shapes the edit", "First-cut review with clear feedback and revision rounds", "Final export in the agreed format and schedule"]
      }
    ],
    faqs: [
      ["What kind of YouTube videos can you edit?", "We can edit talking-head videos, tutorials, interviews, educational content, commentary, explainers and other creator or business videos."],
      ["Do I need to provide timestamps or detailed editing instructions?", "No. Share the footage, a short brief and any examples of the style you like. We can review the material and shape the edit; timestamps and detailed cut notes are optional."],
      ["Can you edit videos on a recurring schedule?", "Yes. We can discuss a recurring workflow for weekly or monthly uploads and agree on scope, footage handover and delivery dates."],
      ["Do you add B-roll, graphics and sound design?", "Yes, where they support the subject and agreed creative direction. We can include B-roll, titles, motion graphics, audio cleanup and colour correction in the project scope."]
    ]
  },
  "short-form-video-editing": {
    eyebrow: "Short-form video editing",
    title: "Short-form video",
    accent: "editing services.",
    description: "Platform-ready editing for Reels, TikTok and YouTube Shorts, shaped to your voice, audience and the way people watch on mobile.",
    metaTitle: "Short-Form Video Editing Services | The Reel Bazar",
    metaDescription: "Get professional Instagram Reels, TikTok and YouTube Shorts editing with strong pacing, readable captions, sound design and clean vertical exports.",
    intro: "The Reel Bazar turns raw clips, talking-head footage and existing long-form content into concise vertical videos. We focus on a clear opening, natural pacing and visual details that help the idea come across without making every edit feel like the same template.",
    sections: [
      {
        title: "Reels, TikTok and YouTube Shorts",
        body: "Each platform has its own viewing habits, but the edit still needs to sound and feel like you. We shape the opening, remove distracting pauses and keep the main point easy to follow from start to finish.",
        points: ["Instagram Reels and TikTok videos", "YouTube Shorts and vertical clips", "Hook refinement and clean pacing", "Platform-ready 9:16 exports"]
      },
      {
        title: "Captions and creative finishing",
        body: "Captions and effects should make the message clearer, not compete with it. We use readable text, considered motion and sound details that fit your content style and audience.",
        points: ["Readable, well-timed captions", "Sound design and music selection", "Motion graphics and supporting visuals", "Colour correction and final quality checks"]
      },
      {
        title: "One-off edits or a repeatable content flow",
        body: "Send individual clips or a longer source video with a short brief and any style references. If you want clips selected from a podcast, interview or YouTube upload, our team can review the source and identify suitable moments; you do not have to cut the footage down first.",
        points: ["Single-video projects or batches of clips", "Team-led review of longer source footage when needed", "Consistent captions, pacing and visual references", "First-cut review, agreed revisions and final vertical exports"]
      }
    ],
    faqs: [
      ["Which platforms do you edit short videos for?", "We prepare vertical videos for Instagram Reels, TikTok and YouTube Shorts, with exports suited to the agreed platform requirements."],
      ["Do I need to select timestamps or make clips before sending footage?", "No. You can share the full source video and a little context. We can review it, identify suitable moments and edit the selected clips; preferred timestamps are welcome but optional."],
      ["Can you find clips in my existing YouTube video or podcast?", "Yes. Share the source video and any context or topics to prioritise. We can review it for suitable moments and edit selected clips into short-form content."],
      ["Can you match the style of my existing videos?", "Yes. Send a few examples and any brand guidelines. We use them to guide caption style, pacing, transitions, graphics and sound."]
    ]
  },
  "podcast-to-shorts-editing": {
    eyebrow: "Podcast-to-Shorts editing",
    title: "Podcast-to-Shorts",
    accent: "editing services.",
    description: "Turn full podcast episodes and interviews into focused vertical clips for YouTube Shorts, Instagram Reels and TikTok—without taking over your recording workflow.",
    metaTitle: "Podcast-to-Shorts Editing Services | The Reel Bazar",
    metaDescription: "Repurpose podcast episodes into polished short-form clips for YouTube Shorts, Instagram Reels and TikTok. Clip selection, captions and editing by The Reel Bazar.",
    intro: "Your podcast may contain several useful stories, opinions and practical takeaways in every episode. The Reel Bazar helps creators, hosts and brands turn those longer recordings into standalone short-form videos. Share the episode or recording link with a little context; our team can review the material, identify suitable moments and prepare clips in a consistent style.",
    sections: [
      {
        title: "Find the moments worth sharing",
        body: "A useful clip needs more than a random cut from a long conversation. We look for moments with a clear point, story or takeaway, then shape each selection so a viewer who has not watched the full episode can still follow it.",
        points: ["Review of supplied podcast or interview footage", "Selection of self-contained moments and useful quotes", "Tighter openings and context where needed", "Clip lengths planned around the subject and platform"]
      },
      {
        title: "Edit each clip for vertical platforms",
        body: "We turn selected moments into clean vertical videos while keeping the speaker and the message at the centre. Captions, reframing, sound treatment and supporting visuals are used where they improve clarity and fit your existing content style.",
        points: ["9:16 vertical framing for Shorts, Reels and TikTok", "Readable, accurately timed captions", "Speaker-focused cuts and thoughtful pacing", "Audio cleanup, sound design and subtle graphics"]
      },
      {
        title: "Build a repeatable workflow for every episode",
        body: "Send the full recording, a short note about the show and any style references. We review the episode, select moments that work as standalone clips and share the first edits for feedback. For recurring shows, we can agree on clip quantities, delivery batches and a review routine after each recording.",
        points: ["No need to prepare timestamps before sending an episode", "Clip selection based on complete, self-contained moments", "First-cut review with agreed feedback and revisions", "Final vertical files delivered in the agreed batches"]
      }
    ],
    faqs: [
      ["Do I need to choose the timestamps myself?", "No. You can share the full episode and any topics you want us to prioritise. We can review the recording and identify suitable moments for short clips."],
      ["Which platforms are the clips prepared for?", "We can prepare vertical edits for YouTube Shorts, Instagram Reels and TikTok. Tell us where you plan to publish so we can account for the intended format."],
      ["Can you work with a video or audio-only podcast?", "Video recordings are best when you want speaker-led clips. If you have audio-only material, we can discuss a suitable visual approach before the project starts."],
      ["Can this be an ongoing service for each episode?", "Yes. We can agree on a recurring workflow, including the number of clips, delivery schedule, style references and review process."]
    ]
  },
  "social-media-management": {
    eyebrow: "Social media",
    title: "Social media management",
    accent: "services.",
    description: "Practical social media support for businesses and creators who need a consistent, well-planned presence across their channels.",
    metaTitle: "Social Media Management for Brands | The Reel Bazar",
    metaDescription: "Keep your brand active with social media planning, content creation, scheduling and reporting for Instagram, Facebook, TikTok, YouTube and LinkedIn.",
    intro: "The Reel Bazar supports businesses and creators with practical social media management, from monthly content planning to creative production and publishing. We build a manageable workflow around your platforms, audience, brand voice and available resources.",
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
    metaTitle: "Website Design & Development | The Reel Bazar",
    metaDescription: "Get a custom, mobile-friendly business, service or personal brand website with clear page structure, contact paths and essential on-page SEO.",
    intro: "The Reel Bazar designs and develops websites for small businesses, service providers, creators and personal brands. Each project is planned around what visitors need to know, the action you want them to take and the content that makes your business credible.",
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

const relatedContent = {
  "video-editing": {
    heading: "Explore our editing guides",
    guides: [["How to choose a video editing service", "/blog/how-to-choose-a-video-editing-service"], ["Short-form vs long-form video editing", "/blog/short-form-vs-long-form-video-editing"]],
    services: [["YouTube video editing", "/services/youtube-video-editing"], ["Short-form video editing", "/services/short-form-video-editing"], ["Podcast-to-Shorts editing", "/services/podcast-to-shorts-editing"]]
  },
  "youtube-video-editing": {
    heading: "More on planning your video content",
    guides: [["YouTube video editing checklist", "/blog/youtube-video-editing-checklist"], ["How to choose a video editing service", "/blog/how-to-choose-a-video-editing-service"]],
    services: [["General video editing", "/services/video-editing"], ["Short-form video editing", "/services/short-form-video-editing"]]
  },
  "short-form-video-editing": {
    heading: "More on short-form content",
    guides: [["Short-form video editing checklist", "/blog/short-form-video-editing-checklist"], ["Short-form vs long-form video editing", "/blog/short-form-vs-long-form-video-editing"], ["How to turn a podcast into short-form videos", "/blog/how-to-turn-a-podcast-into-short-form-videos"]],
    services: [["Podcast-to-Shorts editing", "/services/podcast-to-shorts-editing"], ["YouTube video editing", "/services/youtube-video-editing"]]
  },
  "podcast-to-shorts-editing": {
    heading: "Make more of every recording",
    guides: [["How to turn a podcast into short-form videos", "/blog/how-to-turn-a-podcast-into-short-form-videos"], ["Short-form video editing checklist", "/blog/short-form-video-editing-checklist"]],
    services: [["Short-form video editing", "/services/short-form-video-editing"], ["YouTube video editing", "/services/youtube-video-editing"]]
  },
  "social-media-management": {
    heading: "Related social media guidance",
    guides: [["What social media management includes", "/blog/what-social-media-management-includes"]],
    services: [["Short-form video editing", "/services/short-form-video-editing"], ["Video editing", "/services/video-editing"]]
  },
  "website-design-development": {
    heading: "Plan a clearer business website",
    guides: [["Small business website planning checklist", "/blog/small-business-website-planning-checklist"]],
    services: [["Social media management", "/services/social-media-management"]]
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
              "name": page.title,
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
                { "@type": "ListItem", "position": 3, "name": page.title, "item": `https://www.thereelbazar.com/services/${slug}` }
              ]
            },
            {
              "@type": "FAQPage",
              "mainEntity": page.faqs.map(([question, answer]) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: answer
                }
              }))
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
      {relatedContent[slug] && (
        <section className="rb-section" aria-label="Related guides and services">
          <div className="rb-wrap">
            <div className="max-w-4xl border-t border-white/10 pt-8">
              <p className="rb-eyebrow">Keep exploring</p>
              <h2>{relatedContent[slug].heading}</h2>
              <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold">Helpful guides</h3>
                  <ul className="mt-3 space-y-3">
                    {relatedContent[slug].guides.map(([label, to]) => (
                      <li key={to}><Link className="text-yellow-300 hover:underline" to={to}>{label} ↗</Link></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">Related services</h3>
                  <ul className="mt-3 space-y-3">
                    {relatedContent[slug].services.map(([label, to]) => (
                      <li key={to}><Link className="text-yellow-300 hover:underline" to={to}>{label} ↗</Link></li>
                    ))}
                  </ul>
                </div>
              </div>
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
