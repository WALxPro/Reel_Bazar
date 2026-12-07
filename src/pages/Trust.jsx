import React from 'react'
import ServiceHero from '../components/ServiceHero'
import PageMetadata from '../components/PageMetadata'

const Trust = () => {
  return (
    <>
      <PageMetadata
        title="Our Approach to Creative Projects | The Reel Bazar"
        description="Learn how The Reel Bazar approaches video editing and digital projects through clear communication, tailored creative work and defined deliverables."
      />
      <ServiceHero />

      <main className="w-full bg-black px-5 pb-24 text-white sm:px-8 md:pb-32">
        <div className="mx-auto grid w-full max-w-5xl gap-12 md:grid-cols-2">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Work shaped around your content
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Every project starts with understanding what you are creating,
              who it is for and where it will be published. A short-form social
              video, a YouTube edit and a website each have different needs.
              We use that context to guide the creative direction rather than
              forcing every project into the same template.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Clear scope and communication
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              Before work begins, we discuss the service you need, the assets
              available, the expected deliverables and the project timeline.
              This gives both sides a shared understanding of what is included
              and what needs to happen next. If a brief needs clarification,
              we discuss it before moving forward.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              A considered creative process
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              For video projects, editing decisions such as pacing, captions,
              sound and visual treatment are considered in relation to the
              content and its audience. For social media and website projects,
              the focus is on making the finished work consistent with your
              brand and practical for the platforms where it will be used.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              One conversation, the right support
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">
              The Reel Bazar brings video editing, social media support and
              website design and development together. You can discuss one
              service or a combination of them with the same team, helping
              keep the creative direction connected across your online
              presence.
            </p>
          </section>
        </div>

        <div className="mx-auto mt-14 max-w-5xl border-t border-white/10 pt-8">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            Have a project in mind?
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/70">
            Share your goals, references and the support you are looking for.
            We can discuss the scope, next steps and a suitable approach before
            you decide how to proceed.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-flex border border-white/30 px-6 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-black"
          >
            Talk to our team
          </a>
        </div>
      </main>
    </>
  )
}

export default Trust
