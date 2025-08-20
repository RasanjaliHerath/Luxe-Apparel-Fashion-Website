import { motion } from "framer-motion";
import { Diamond } from "lucide-react";
import ImageWithFallback from "../../components/ui/ImageWithFallback";
import ImageName from "../../assets/Accessories.webp";

export default function HeroSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src={ImageName}
          alt="Luxury accessories collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-6 py-3 mb-6">
            <Diamond className="w-5 h-5 text-amber-400" />
            <span className="text-amber-300 font-medium">Luxury Accessories</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium mb-6 text-white">
            Exquisite Accessories
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed font-normal">
            Complete your luxury ensemble with our carefully curated selection of premium
            accessories and fine jewelry.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
