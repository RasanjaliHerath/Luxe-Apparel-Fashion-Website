import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";
import { Button } from "../ui/button";
import ParisImage from '../../assets/Paris.webp';
import ColomboImage from '../../assets/Colombo.webp';
import KandyImage from '../../assets/Kandy.webp';

const ContactFormAndMap = () => {
  const locations = [
    {
      name: "LUXE Paris",
      address: "8 Place Vendôme, 75001 Paris, France",
      phone: "+33 1 55 55 55 55",
      email: "paris@luxe.com",
      hours: "Mon-Sat: 10AM-7PM, Sun: Closed",
      image: ParisImage,
      isMainStore: true
    },
    {
      name: "LUXE Colombo",
      address: "123 Galle Road, Colombo 03, Sri Lanka",
      phone: "+94 11 234 5678",
      email: "colombo@luxe.com",
      hours: "Mon-Sat: 9AM-8PM, Sun: 10AM-6PM",
      image: ColomboImage,
      isMainStore: true
    },
    {
      name: "LUXE Kandy",
      address: "45 Peradeniya Road, Kandy, Sri Lanka",
      phone: "+94 81 223 4567",
      email: "kandy@luxe.com",
      hours: "Mon-Sat: 9AM-7PM, Sun: 10AM-5PM",
      image: KandyImage
    }
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>

          {/* Store Locations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-medium text-white mb-8">
              Visit Our Stores
            </h3>
            <div className="space-y-6">
              {locations.map((location, index) => (
                <motion.div
                  key={index}
                  className="bg-neutral-900 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {location.isMainStore && (
                    <div className="inline-block bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                      Flagship Store
                    </div>
                  )}
                  <h4 className="text-lg font-medium text-white mb-4">
                    {location.name}
                  </h4>
                  <div className="space-y-3 text-gray-300">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{location.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-amber-500" />
                      <a
                        href={`tel:${location.phone}`}
                        className="hover:text-amber-400 transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-amber-500" />
                      <a
                        href={`mailto:${location.email}`}
                        className="hover:text-amber-400 transition-colors"
                      >
                        {location.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{location.hours}</span>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="w-full mt-6 border-2 border-gray-700 text-white hover:border-amber-400 hover:bg-amber-500/10 py-3 rounded-xl transition-all duration-300"
                    >
                      Get Directions
                    </Button>
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormAndMap;
