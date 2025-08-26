import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import ImageWithFallback from "./ui/ImageWithFallback";
import heroVideo from "../assets/Story.webm";
import boutiqueEntrance from "../assets/1.webp";

import showroomVideo from "../assets/show.webm";
import fashionDisplay from "../assets/2.webp";
import mannequinVideo from "../assets/Manu.webm";
import flagshipArchitecture from "../assets/3.webp";
import craftsmanshipVideo from "../assets/Craf.webm";
import experienceReelVideo from "../assets/video.webm";
import experienceReelPoster from "../assets/5.webp"; 
import Kandy  from "../assets/Kandy.webp"; 
import Paris from "../assets/Paris.webp"; 
import Colombo from "../assets/Colombo.webp"; 
import Newyork from "../assets/1.webp"; 

export default function LuxeStory() {
  const [isExperienceReelPlaying, setIsExperienceReelPlaying] = useState(false);
  const [hoveredShowroom, setHoveredShowroom] = useState(null);
  const experienceReelRef = useRef(null);
  const heroRef = useRef(null);
  const galleryRef = useRef(null);

 const galleryItems = [
  {
    type: "image",
    src: boutiqueEntrance,
    alt: "Luxury boutique entrance"
  },
  {
    type: "video",
    src: showroomVideo,
   
    alt: "Showroom interior details"
  }
  ,
  {
    type: "video",
    src: craftsmanshipVideo,

    alt: "Craftsmanship details"
  },
  {
    type: "image",
    src: fashionDisplay,
    alt: "Exclusive fashion displays"
  },
  {
    type: "video",
    src: mannequinVideo,

    alt: "Luxury mannequin styling"
  },
  {
    type: "image",
    src: flagshipArchitecture,
    alt: "Flagship store architecture"
  }
];


  const showroomLocations = [
    {
      name: "New York",
      location: "Fifth Avenue Flagship",
      image: Newyork ,
      description: "Manhattan's premier luxury destination"
    },
    {
      name: "Paris",
      location: "Place Vendôme Atelier",
      image: Paris,
      description: "French elegance and savoir-faire"
    },
    {
      name: "Colombo",
      location: "Mayfair Gallery",
      image: Colombo,
      description: "British heritage meets modern luxury"
    },
    {
      name: "Kandy",
      location: "Ginza Experience",
      image: Kandy,
      description: "Where tradition meets innovation"
    }
  ];

  const handleExperienceReelPlay = () => {
    setIsExperienceReelPlaying(true);
    if (experienceReelRef.current) {
      experienceReelRef.current.play();
    }
  };

  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = 400;
      galleryRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Video Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-1 h-32 bg-luxe-gold opacity-40 rotate-12"></div>
          <div className="absolute bottom-32 left-20 w-px h-24 bg-gradient-to-t from-luxe-gold to-transparent opacity-60"></div>
          <div className="absolute top-1/2 left-10 w-8 h-8 border border-luxe-gold/30 rotate-45"></div>
        </div>

        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            className="text-center text-white max-w-4xl mx-auto px-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span 
                className="inline-block text-yellow-200 uppercase tracking-widest mb-6"
                style={{ 
                  fontSize: "var(--luxe-font-size-small)",
                  fontWeight: "var(--font-weight-medium)",
                  letterSpacing: "0.2em"
                }}
              >
                Since 1998
              </span>
            </motion.div>
            
         <h1
  className="text-yellow-600 mb-12 leading-none"
  style={{
    fontFamily: "Playfair Display, Georgia, serif",
    fontSize: "clamp(3rem, 8vw, 7rem)",
    fontWeight: "400",
    letterSpacing: "-0.02em"
  }}
>
  The LUXE
  <br />
  <span className="text-luxe-gold italic">Story</span>
</h1>


            <motion.div
              className="w-24 h-px bg-luxe-gold mx-auto opacity-60"
              initial={{ width: 0 }}
              animate={{ width: "6rem" }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center text-yellow-400">
            <span 
              className="mb-4 uppercase tracking-wider"
              style={{ fontSize: "var(--luxe-font-size-small)" }}
            >
              Discover
            </span>
            <div className="w-px h-16 bg-gradient-to-b from-luxe-gold/60 to-transparent"></div>
          </div>
        </motion.div>
      </section>

      {/* Showroom Gallery */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 
              className= "text-yellow-400 mb-8 "
              style={{ 
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: "var(--luxe-font-size-heading)",
                fontWeight: "400",
                letterSpacing: "-0.01em"
              }}
            >
              Behind the Scenes
            </h2>
            
            <div className="w-16 h-px bg-luxe-gold mx-auto opacity-80"></div>
          </motion.div>

          {/* Gallery Navigation */}
          <div className="flex justify-center mb-8">
            <div className="flex gap-4">
              <button
                onClick={() => scrollGallery('left')}
                className="w-12 h-12 rounded-full border border-yellow-400 text-yellow-400 hover:bg-luxe-gold/10 transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => scrollGallery('right')}
                className="w-12 h-12 rounded-full border border-yellow-400 text-yellow-400 hover:bg-luxe-gold/10 transition-all duration-300 flex items-center justify-center backdrop-blur-sm"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Scrollable Gallery */}
          <div 
            ref={galleryRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide pb-8"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={index}
                className="flex-shrink-0 group"
                style={{ scrollSnapAlign: 'center' }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative w-80 h-96 rounded-3xl overflow-hidden bg-gray-800">
                  {item.type === 'image' ? (
                    <ImageWithFallback
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <video
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        muted
                        loop
                        autoPlay
                        playsInline
                      >
                        <source src={item.src} type="video/mp4" />
                      </video>
                      <div className="absolute top-4 right-4 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <p 
                      className="text-luxe-gold"
                      style={{ 
                        fontSize: "var(--luxe-font-size-small)",
                        fontWeight: "var(--font-weight-normal)"
                      }}
                    >
                      {item.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Reel */}
      <section className="py-32 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-white mb-8"
              style={{ 
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: "var(--luxe-font-size-heading)",
                fontWeight: "400"
              }}
            >
              The LUXE Experience
            </h2>
            
            <p 
              className="text-gray-300 max-w-2xl mx-auto"
              style={{ 
                fontSize: "var(--luxe-font-size-body)",
                fontWeight: "var(--font-weight-normal)",
                lineHeight: "1.7"
              }}
            >
              Witness the artistry, craftsmanship, and passion that defines our legacy
            </p>
          </motion.div>

          <motion.div
            className="relative aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
           <video
  ref={experienceReelRef}
  className="w-full h-full object-cover"
  poster={experienceReelPoster} // ✅ imported image as poster
  controls={isExperienceReelPlaying}
>
  <source src={experienceReelVideo} type="video/mp4" />
</video>


            {!isExperienceReelPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                <motion.button
                  onClick={handleExperienceReelPlay}
                  className="group flex items-center gap-4 bg-luxe-gold text-black px-12 py-6 rounded-full transition-all duration-300 hover:bg-luxe-gold-light hover:scale-105 shadow-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span 
                    style={{ 
                      fontSize: "var(--luxe-font-size-body)",
                      fontWeight: "var(--font-weight-medium)"
                    }}
                  >
                    Play Full Story
                  </span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Showroom Highlights Grid */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 
              className="text-white mb-8"
              style={{ 
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: "var(--luxe-font-size-heading)",
                fontWeight: "400"
              }}
            >
              Global Destinations
            </h2>
            
            <div className="w-16 h-px bg-luxe-gold mx-auto opacity-80"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {showroomLocations.map((location, index) => (
              <motion.div
                key={index}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-800 cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredShowroom(index)}
                onMouseLeave={() => setHoveredShowroom(null)}
                whileHover={{ y: -12 }}
              >
                <ImageWithFallback
                  src={location.image}
                  alt={`${location.name} showroom`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h3 
                    className="text-luxe-gold mb-2"
                    style={{ 
                      fontFamily: "Playfair Display, Georgia, serif",
                      fontSize: "var(--luxe-font-size-subheading)",
                      fontWeight: "400"
                    }}
                  >
                    {location.name}
                  </h3>
                  <p 
                    className="text-white/80 mb-1"
                    style={{ 
                      fontSize: "var(--luxe-font-size-small)",
                      fontWeight: "var(--font-weight-medium)"
                    }}
                  >
                    {location.location}
                  </p>
                  <p 
                    className="text-white/60 text-sm"
                    style={{ 
                      fontSize: "var(--luxe-font-size-small)",
                      fontWeight: "var(--font-weight-normal)"
                    }}
                  >
                    {location.description}
                  </p>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-500 ${
                  hoveredShowroom === index ? 'opacity-100' : 'opacity-0'
                }`}>
                  <motion.div
                    className="text-center text-white"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ 
                      y: hoveredShowroom === index ? 0 : 20,
                      opacity: hoveredShowroom === index ? 1 : 0 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <p 
                      className="text-luxe-gold mb-4"
                      style={{ 
                        fontSize: "var(--luxe-font-size-body)",
                        fontWeight: "var(--font-weight-medium)"
                      }}
                    >
                      Explore Showroom
                    </p>
                    <div className="w-12 h-px bg-luxe-gold mx-auto"></div>
                  </motion.div>
                </div>

                {/* Decorative Corner Element */}
                <div className="absolute top-6 right-6 w-8 h-8 border border-luxe-gold/30 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-20 bg-gradient-to-t from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <p 
              className="text-gray-300 italic mb-8"
              style={{ 
                fontFamily: "Playfair Display, Georgia, serif",
                fontSize: "var(--luxe-font-size-subheading)",
                fontWeight: "400",
                lineHeight: "1.6"
              }}
            >
              "Every thread tells a story. Every stitch holds a dream. 
              <br />
              This is the essence of LUXE."
            </p>
            
            <div className="flex items-center justify-center gap-4 text-luxe-gold/60">
              <div className="w-8 h-px bg-luxe-gold/60"></div>
              <div className="w-2 h-2 bg-luxe-gold/60 rounded-full"></div>
              <div className="w-8 h-px bg-luxe-gold/60"></div>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        video {
          object-position: center center;
        }
        
        @media (max-width: 768px) {
          .aspect-video {
            aspect-ratio: 16/10;
          }
        }
      `}</style>
    </div>
  );
}