import { motion } from "framer-motion";

const faqs = [
  {
    question: "What are your return policies?",
    answer: "We offer a 30-day return policy for all unworn items with original tags and packaging."
  },
  {
    question: "Do you offer personal shopping services?",
    answer: "Yes, our expert stylists provide complimentary personal shopping consultations both in-store and virtually."
  },
  {
    question: "How do I care for luxury items?",
    answer: "Each item comes with specific care instructions. Our team also provides guidance on proper maintenance and storage."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide to over 100 countries with secure, insured delivery options."
  }
];

const FAQSection = () => (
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
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Find answers to common questions about shopping with LUXE.
        </p>
      </motion.div>
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-8 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
                                <h4 className="text-lg font-medium text-white mb-4">{faq.question}</h4>
              <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default FAQSection;
