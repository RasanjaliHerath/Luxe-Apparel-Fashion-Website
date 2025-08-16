import React, { useState, useEffect } from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import  ImageWithFallback  from "../components/ui/ImageWithFallback"; 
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

  // Dynamic image cycling state
  const [activeImageSet, setActiveImageSet] = useState(0);
  const [animationPhase, setAnimationPhase] = useState(0);

  // Luxury fashion image sets
  const imageSets = [
    {
      main: Main,
      overlay1: Layer3,
      overlay2: As,
      accent:  Boys
    },
    {
      main: Kids,
      overlay1: Shoes,
      overlay2: Layer2,
      accent: Car
    },
    {
      main: Men ,
      overlay1: Hat,
      overlay2: Main2,
      accent: Layer1
    }
  ];

  // Auto-cycle images
  useEffect(() => {
    const imgInterval = setInterval(() => {
      setActiveImageSet((prev) => (prev + 1) % imageSets.length);
    }, 5000);
    const phaseInterval = setInterval(() => {
      setAnimationPhase((prev) => (prev + 1) % 4);
    }, 1200);

    return () => {
      clearInterval(imgInterval);
      clearInterval(phaseInterval);
    };
  }, []);

  const currentImageSet = imageSets[activeImageSet];

  const handleExploreClick = () => {
    navigate("/exploreCollection");
  };

  return (
    <section className="relative h-screen overflow-hidden" id="hero">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        {/* Main Image */}
        <div className="absolute inset-0 opacity-80">
          <ImageWithFallback
            src={currentImageSet.main}
            alt="Luxury fashion"
            className="w-full h-full object-cover transition-all duration-2000 ease-in-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        </div>

        {/* Overlay Images */}
        <div className="absolute inset-0">
          {/* Top Right */}
          <div
            className="absolute top-0 right-0 w-1/2 h-3/5 transition-opacity duration-1000"
            style={{
              opacity:
                animationPhase === 0
                  ? 0.7
                  : animationPhase === 1
                  ? 0.3
                  : animationPhase === 2
                  ? 0.9
                  : 0.1
            }}
          >
            <ImageWithFallback
              src={currentImageSet.overlay1}
              alt="Fashion detail"
              className="w-full h-full object-cover rounded-bl-[3rem] shadow-2xl"
            />
          </div>

          {/* Bottom Left */}
          <div
            className="absolute bottom-0 left-0 w-2/5 h-2/5 transition-opacity duration-1000"
            style={{
              opacity:
                animationPhase === 1
                  ? 0.8
                  : animationPhase === 2
                  ? 0.2
                  : animationPhase === 3
                  ? 0.6
                  : 0.4
            }}
          >
            <ImageWithFallback
              src={currentImageSet.overlay2}
              alt="Luxury accessories"
              className="w-full h-full object-cover rounded-tr-[2rem] shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-6">
            <div className="inline-block bg-yellow-400 text-black font-semibold px-4 py-2 text-sm animate-pulse rounded">
              NEW COLLECTION 2025
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              <span className="block animate-fade-in-left">Luxury</span>
              <span className="block text-yellow-400 animate-fade-in-left delay-200">
                Fashion
              </span>
              <span className="block animate-fade-in-left delay-400">
                Redefined
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-lg leading-relaxed animate-fade-in delay-500">
              Discover exclusive collections from the world's most prestigious
              brands. Where elegance meets innovation.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6">
            <Button
              onClick={handleExploreClick}
              className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition"
            >
              <span>Explore Collection</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            {/* <Button
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-black transition"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Story
            </Button> */}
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
