import React, { useRef, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { VolumeX, Volume2 } from "lucide-react";
import { projects } from "../data/projects";
import { caseStudyDetails } from "../data/caseStudyDetails";
import PageMetadata from "../components/PageMetadata";

const SingleCaseStudy = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const details = caseStudyDetails[slug];

  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [aspectRatio, setAspectRatio] = useState(16 / 9);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  const applyAspectRatio = () => {
    const vid = videoRef.current;
    if (!vid || !vid.videoWidth || !vid.videoHeight) return;
    setAspectRatio(vid.videoWidth / vid.videoHeight);
  };

  useEffect(() => {
    const vid = videoRef.current;
    if (vid && vid.readyState >= 1) applyAspectRatio();
  }, [project?.video]);

  if (!project) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[var(--bg)]">
        <p className="text-white/60">Project not found.</p>
      </section>
    );
  }

  const servicePath = "/services/video-editing";

  return (
    <>
      <PageMetadata
        title={`${project.title} – ${project.category || project.type} | Reel Bazar`}
        description={`See The Reel Bazar's ${project.category || project.type} ${project.type.toLowerCase()} edit: ${project.title}. Explore the editing approach, pacing, visuals and creative details.`}
      />
      <section className="w-full bg-[var(--bg)] px-5 pb-[100px] pt-[120px] sm:px-8 md:px-12 md:pt-[150px] lg:px-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mx-auto mb-10 flex max-w-4xl flex-col items-center text-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--pn)] px-4 py-2 text-sm text-white/80">
              <span className="text-white/40">•</span>
              {project.type}
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-white/50">
              {project.number && <span>{project.number}</span>}
              {project.orientation && <><span>•</span><span>{project.orientation}</span></>}
              {project.category && <><span>•</span><span>{project.category}</span></>}
            </div>
          </div>

          <div className="flex w-full justify-center">
            <div
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[var(--bg)]"
              style={{ aspectRatio, width: "auto", height: "min(65vh, 580px)", maxWidth: "100%" }}
            >
              <video
                ref={videoRef}
                src={project.video}
                onLoadedMetadata={applyAspectRatio}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
              <button
                onClick={toggleMute}
                className="absolute bottom-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ln)] bg-[var(--pn)] text-white backdrop-blur-xl"
                aria-label={muted ? "Unmute video" : "Mute video"}
              >
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-10">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">Project overview</h2>
              <p className="text-[15px] leading-7 text-white/60 sm:text-base">{project.description}</p>
              {details?.overview && (
                <p className="mt-4 text-[15px] leading-7 text-white/60 sm:text-base">{details.overview}</p>
              )}
            </section>

            {details?.approach && (
              <section>
                <h2 className="mb-3 text-xl font-semibold text-white sm:text-2xl">Editing approach</h2>
                <p className="text-[15px] leading-7 text-white/60 sm:text-base">{details.approach}</p>
              </section>
            )}

            <section className="rounded-2xl border border-white/10 bg-[var(--pn)] p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white sm:text-2xl">Need video editing support?</h2>
              <p className="mt-3 text-[15px] leading-7 text-white/60">
                Explore our video editing service to see how we approach short-form, long-form and animated content for creators and brands.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
                <Link to={servicePath} className="text-[var(--accent)] transition-opacity hover:opacity-80">
                  Explore video editing services
                </Link>
                <Link to="/contact" className="text-white transition-opacity hover:opacity-80">
                  Discuss a project
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default SingleCaseStudy;
