import PageHero from '../components/PageHero'
import Work from '../components/Work'
import PageMetadata from '../components/PageMetadata'

const CaseStudy = () => {
  return (
    <>
    <PageMetadata title="Video Editing Portfolio | The Reel Bazar" description="Explore video editing projects by The Reel Bazar, including Reels, YouTube videos, talking-head edits and animated explainers." />
    <PageHero eyebrow="Selected work" title="Work that" accent="holds attention." description="Websites, social media campaigns and video edits made for real audiences." video="/case.mp4" />
    <Work/>
    </>
  )
}

export default CaseStudy
