import React from "react";
import { Quote } from "lucide-react";

import emmaImg from "../assets/emma.webp";
import markusImg from "../assets/markes.webp";
import sofiaImg from "../assets/sofia.webp";

import CardComponents from "../components/ui/card";
const { Card, CardContent } = CardComponents;

const testimonials = [
  {
    quote: "LUXE has completely transformed my wardrobe. The quality and style are unmatched.",
    author: "Ava Cross",
    role: "Fashion Influencer",
    followers: "2.3M followers",
    image: emmaImg,
  },
  {
    quote: "Every piece tells a story. This is where luxury meets authenticity.",
    author: "Jaxon Reeve",
    role: "Style Editor",
    followers: "Élan Monthly",
    image: markusImg,
  },
  {
    quote: "The attention to detail and craftsmanship is extraordinary. Truly luxury fashion.",
    author: "Luna Sterling",
    role: "Celebrity Stylist",
    followers: "1.8M followers",
    image: sofiaImg,
  },
];

function TestimonialSection() {
  return (
    <section className="py-20">
      <div className="container px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            What They Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Fashion influencers and style icons share their experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 bg-gray-800 p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-0 space-y-6">
                <Quote className="h-8 w-8 text-yellow-500" />
                <p className="text-lg leading-relaxed text-white italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full border-4 border-yellow-500 overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-white">{testimonial.author}</p>
                    <p className="text-sm text-gray-300">{testimonial.role}</p>
                    <p className="text-xs text-yellow-500">{testimonial.followers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
