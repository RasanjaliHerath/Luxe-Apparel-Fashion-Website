import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "../components/ui/button";
import heroVideo from "../assets/video.webm";
import heroImg from "../assets/Logo.webp";
import { useNavigate } from "react-router-dom"; 

const HomePage = () => {
  const parallaxOffset = 0;
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/exploreCollection");
  };

  return (
    <section className="relative h-screen overflow-hidden" id="hero">
      {/* 🔁 Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={heroVideo} type="video/webm" />
        Your browser does not support the video tag.
      </video>

      {/* 🔲 Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10" />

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

         
           <div className="flex flex-col sm:flex-row gap-6">
            <Button
              onClick={handleExploreClick}
              className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition"
            >
              <span>Explore Collection</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-black transition"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Story
            </Button>
          </div>
        </div>

        {/* Hero Side Image */}
        <div className="hidden lg:block absolute right-8 top-1/2 transform -translate-y-1/2 z-10">
          <div className="w-80 h-80 relative rounded-full overflow-hidden shadow-lg">
           <img
  src={heroImg}
  alt="Hero Visual"
  className="w-full h-full object-cover rounded-3xl"
/>

            <div className="absolute inset-0 bg-gradient-to-br from-yellow-300/20 to-transparent rounded-3xl"></div>
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition duration-500 rounded-3xl">
              <Play className="w-12 h-12 text-white" />
            </div>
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
