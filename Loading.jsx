import React from "react";
import { FloatingElement, Typewriter } from "../components/ui/animated";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 bg-luxury-black flex items-center justify-center">
      <div className="text-center space-y-8">
        <FloatingElement>
          <div className="h-16 w-16 bg-gradient-to-br from-luxury-gold to-luxury-gold-dark rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-luxury-black font-bold text-2xl">L</span>
          </div>
        </FloatingElement>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-luxury-white tracking-tight">
            <Typewriter text="LUXE" speed={150} />
          </h1>
          <div className="w-32 h-1 bg-luxury-gold/20 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-luxury-gold rounded-full animate-pulse"></div>
          </div>
          <p className="text-luxury-white/60 text-sm uppercase tracking-wider">
            Crafting Excellence
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
