import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import contactImage from '../assets/contact.webp';
import ContactFormAndMap from "../components/Contact/ContactFormAndMap";
import ContactMethods from "../components/Contact/ContactMethods";
import FAQSection from "../components/Contact/FAQSection";
import ImageWithFallback from "../components/ui/ImageWithFallback";

export function ContactPage() {

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src={contactImage}
            alt="Luxury retail experience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-amber-600 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-6 py-3 mb-8">
              <MapPin className="w-5 h-5 text-amber-400" />
              <span className="text-amber-300 font-medium">Get In Touch</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium mb-8 leading-tight">
              Contact <br />
              <span className="text-amber-400">LUXE</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed font-normal max-w-3xl mx-auto">
              We're here to provide personalized service and expert guidance 
              for all your luxury fashion needs. Reach out to our team today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <ContactMethods />

      {/* Contact Form & Map */}
      <ContactFormAndMap />

      {/* FAQ Section */}
      <FAQSection />
    </div>
  );
}
export default ContactPage;
