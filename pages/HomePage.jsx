import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import ImageWithFallback from "../components/ui/ImageWithFallback"; 

import Main from "../assets/Clothing.webp";
import Boys from "../assets/Boys.webp";
import Shoes from "../assets/Shoes.webp";
import Kids from "../assets/kids.webp";
import Main2 from "../assets/Main2.webp"; 
import Men from "../assets/Men.webp"; 
import Layer1 from "../assets/Layer1.webp"; 
import Layer2 from "../assets/Layer2.webp"; 
import Layer3 from "../assets/Layer3.webp"; 
import Car from "../assets/Car.webp"; 
import Hat from "../assets/Hat.webp"; 
import As from "../assets/As.webp"; 

const HomePage = () => {
  const navigate = useNavigate();

  // 3 sets of 3 images
  const slides = [
    [Main, Kids, Men],
    [Layer1, Layer2, Layer3],
    [Car, Hat, As],
    [Boys,Shoes,Main2]
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000); // change every 4 sec
    return () => clearInterval(interval);
  }, []);

  const handleExploreClick = () => {
    navigate("/exploreCollection");
  };

  return (
    <section className="relative h-screen overflow-hidden" id="hero">
      {/* Background Grid */}
      <div className="absolute inset-0 grid grid-cols-3">
        {slides[activeSlide].map((img, index) => (
          <div key={index} className="relative w-full h-full">
            <ImageWithFallback
              src={img}
              alt={`Slide ${index}`}
              className="w-full h-full object-cover transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      {/* Hero Content Centered */}
      <div className="relative z-20 flex items-center justify-center h-full px-4 text-center">
        <div className="max-w-3xl space-y-8">
          <div className="inline-block bg-yellow-400 text-black font-semibold px-4 py-2 text-sm animate-pulse rounded">
            NEW COLLECTION 2025
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
            <span className="block">Luxury</span>
            <span className="block text-yellow-400">Fashion</span>
            <span className="block">Redefined</span>
          </h1>
          <p className="text-xl lg:text-2xl text-white/90 leading-relaxed">
            Discover exclusive collections from the world's most prestigious
            brands. Where elegance meets innovation.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              onClick={handleExploreClick}
              className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition"
            >
              <span>Explore Collection</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center items-start">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
