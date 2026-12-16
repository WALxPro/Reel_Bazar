import React from "react";
import Hero from "../components/Hero";
import Reels from "../components/Reels";
import HomeWork from "../components/HomeWork";
import HowItWorks from "../components/Howitworks";
import ServicesContent from "../components/ServicesContent";
import PageMetadata from "../components/PageMetadata";
import CTASection from "../components/CTASection";

const Home = () => {
  return (
    <>
      <PageMetadata
        title="Video Editing & Creative Services | The Reel Bazar"
        description="Professional video editing, social media management and website design for creators and brands. Explore The Reel Bazar services and portfolio."
      />
      <Hero />
      <Reels />
      <HomeWork />
      <ServicesContent />
      <HowItWorks />
      <CTASection />
    </>
  );
};

export default Home;
