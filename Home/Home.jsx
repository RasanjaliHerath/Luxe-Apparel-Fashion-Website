// src/Pages/Home.jsx

import React from "react";
import CategorySection from "../components/Clothing/CategorySection";
import NewsletterSection from "../components/NewsletterSection";
import FeaturedBrands from "../components/FeaturedBrands";
import HeroSection  from "../pages/HomePage";
import TestimonialSection from "../components/TestimonialSection";
import ContactMethods from "../components/Contact/ContactMethods";
import Timeline from "../components/InteractiveTimeline";
import InteractiveStats from "../components/InteractiveStatsSection";
import TrendingNow from '../components/TrendingNow';
import AboutUsTeaser from '../components/AboutUsTeaser';
import KidsClothing from "../pages/KidsClothing";
 // Ensure this path is correct

// Import other sections as needed, like HeroSection, FeaturedBrands, etc.

const Home = () => {
  return (
    <div className="home-page">
      {/* Example: Add your hero section here */}
      { <HeroSection /> }

      {/* Category Section */}
      <InteractiveStats />
 {/* <Timeline /> */}
 <AboutUsTeaser />
      <FeaturedBrands />
     
      <CategorySection />
   
<TrendingNow />
   

     <TestimonialSection/>

      {/* Newsletter Section */}
      <NewsletterSection />
      <ContactMethods />
    </div>
  );
};

export default Home;
