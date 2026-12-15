import PageHero from '../components/PageHero'
import Work from '../components/Work'
import PageMetadata from '../components/PageMetadata'

const CaseStudy = () => {
  return (
    <>
      <PageMetadata
        title="Video Editing Portfolio | The Reel Bazar"
        description="Watch selected video editing samples from The Reel Bazar, including short-form social videos, YouTube edits and animated explainers. See the creative approach behind each project."
      />
      <PageHero
        eyebrow="Selected portfolio"
        title="The work"
        accent="speaks for itself."
        description="A closer look at our approach to short-form edits, long-form storytelling and motion-led explainers."
        video="/case.mp4"
      />
      <Work />
    </>
  )
}

export default CaseStudy
