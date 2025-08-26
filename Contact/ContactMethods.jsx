import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "../ui/button";

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak directly with our luxury fashion consultants",
    contact: "+94 77 123 4567",
    action: "Call Now",
    link: "tel:+94771234567" // phn number
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Get detailed assistance via email within 24 hours",
    contact: "support@luxe.com",
    action: "Send Email",
    link: "mailto:support@luxe.com"
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat instantly with our customer service team on WhatsApp",
    contact: "Available 24/7",
    action: "Start Chat",
    link: "https://wa.me/94771234567" // WhatsApp  number
  }
];


const ContactMethods = () => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
                        <h2 className="text-3xl lg:text-4xl font-medium text-white mb-6">
          How Can We Help?
        </h2>
        <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Choose the best way to connect with our luxury fashion experts.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-8">
        {contactMethods.map((method, index) => {
          const IconComponent = method.icon;
          return (
            <motion.div
              key={index}
              className="text-center p-8 bg-gray-800 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <IconComponent className="w-8 h-8 text-amber-600" />
              </div>
                                <h3 className="text-xl font-medium text-white mb-4">{method.title}</h3>
              <p className="text-gray-200 mb-4 leading-relaxed">{method.description}</p>
                              <div className="text-lg font-medium text-white mb-6">{method.contact}</div>
              <a href={method.link} target="_blank" rel="noopener noreferrer">
  <Button className="bg-amber-400 hover:bg-amber-500 text-black font-medium px-8 py-3 rounded-full transition-all duration-300 hover:scale-105">
    {method.action}
  </Button>
</a>

            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ContactMethods;
