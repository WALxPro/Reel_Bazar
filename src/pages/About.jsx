import React from 'react'
import PageHero from '../components/PageHero'
import AboutSection from '../components/AboutSection'
import CTASection from '../components/CTASection'
import PageMetadata from '../components/PageMetadata'
import Testimonials from '../components/Testimonials'

const About = () => {
  return (
    <>
    <PageMetadata
      title="About The Reel Bazar | Creative Video & Digital Services"
      description="Meet The Reel Bazar, a creative team providing video editing, social media management and website development for growing brands and creators."
      canonicalUrl="https://www.thereelbazar.com/about-us"
    />
    <PageHero eyebrow="About the studio" title="Ideas made" accent="visible." description="One creative team for video editing, social media management and website development." video="/about.mp4" />
    <AboutSection/>
    <CTASection/>
   
    </>
  )
}

export default About
