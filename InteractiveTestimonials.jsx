
import { Quote, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

const testimonialsData = [
  {
    quote: "LUXE has redefined what luxury fashion means to me. Every piece tells a story.",
    author: "Emma Watson",
    role: "Fashion Icon",
    rating: 5
  },
  {
    quote: "The attention to detail and craftsmanship is unparalleled in the industry.",
    author: "David Beckham", 
    role: "Style Ambassador",
    rating: 5
  },
  {
    quote: "Their sustainable approach to luxury is exactly what the world needs.",
    author: "Greta Thunberg",
    role: "Environmental Activist", 
    rating: 5
  }
];

const InteractiveTestimonials = ({ styles }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={`${styles.section} bg-gray-900 text-white`}>
      <div className={styles.container}>
        <h2 className={`${styles.heading} text-center mb-16`}>What People Say</h2>
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl glass-effect p-12 text-center">
            <Quote className="h-16 w-16 text-yellow-400 mx-auto mb-8 opacity-50" />
            {testimonialsData.map((testimonial, index) => (
              <div 
                key={index}
                className={`transition-all duration-500 ${
                  currentTestimonial === index 
                    ? 'opacity-100 transform translate-x-0' 
                    : 'opacity-0 transform translate-x-full absolute inset-0 flex flex-col justify-center'
                }`}
              >
                <p className="text-2xl lg:text-3xl leading-relaxed mb-8 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div>
                  <p className="text-xl font-bold text-yellow-400 mb-2">{testimonial.author}</p>
                  <p className="text-gray-300">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8 space-x-3">
            {testimonialsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index ? 'bg-yellow-400 scale-125' : 'bg-gray-600 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTestimonials;
