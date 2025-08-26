import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion } from "framer-motion";
import { Sparkles, Mail } from "lucide-react";

import emailjs from "@emailjs/browser";

const flickerClasses = ['animate-flicker1', 'animate-flicker2', 'animate-flicker3'];

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // 'success' or 'error' or null
  const [loading, setLoading] = useState(false);

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    setLoading(true);
    setStatus(null);

    const templateParams = {
      user_email: email, // This key must match the variable you used in your EmailJS template
    };

    emailjs.send(
      "service_aooqiya", // your Service ID
      "template_n0dge5g", // your Template ID
      templateParams,
      "3kokuht1HAiAvmqtL" // your Public Key
    )
      .then(() => {
        setStatus("success");
        setEmail("");
      })
      .catch(() => {
        setStatus("error");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      {/* Flickering Balls Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Left Side Flickering Balls */}
        {[...Array(40)].map((_, i) => {
          const size = Math.random() * 4 + 3;
          const delay = Math.random() * 5;
          const duration = 3 + Math.random() * 2;
          const flickerClass = flickerClasses[i % flickerClasses.length];
          return (
            <div
              key={`left-flicker-${i}`}
              className={`absolute rounded-full bg-yellow-300 ${flickerClass}`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${Math.random() * 20}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          );
        })}

        {/* Right Side Flickering Balls */}
        {[...Array(40)].map((_, i) => {
          const size = Math.random() * 4 + 3;
          const delay = Math.random() * 5;
          const duration = 3 + Math.random() * 2;
          const flickerClass = flickerClasses[i % flickerClasses.length];
          return (
            <div
              key={`right-flicker-${i}`}
              className={`absolute rounded-full bg-yellow-300 ${flickerClass}`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                right: `${Math.random() * 20}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          );
        })}
      </div>

      {/* Glowing Background Circles */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-amber-600 rounded-full blur-3xl"></div>
      </div>

      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 font-medium">Exclusive Access</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Stay Ahead of Fashion
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Be the first to discover new collections, exclusive offers, and insider
            fashion insights.
          </p>

          <motion.div
            className="max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Enter your email address"
                  className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400 rounded-full py-6 focus:bg-white/20 focus:border-amber-400/50 transition-all duration-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  name="user_email"
                  required
                />
              </div>
              <Button
                className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
                onClick={handleSubscribe}
                disabled={loading}
              >
                <span className="flex items-center gap-2">
                  {loading ? "Subscribing..." : "Subscribe"}
                  <Sparkles className="w-4 h-4" />
                </span>
              </Button>
            </div>
            {status === "success" && (
              <p className="mt-4 text-green-400">Thank you for subscribing!</p>
            )}
            {status === "error" && (
              <p className="mt-4 text-red-400">
                Oops! Something went wrong. Please try again.
              </p>
            )}
          </motion.div>

          <motion.div
            className="flex items-center justify-center gap-8 mt-12 text-sm text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span>50,000+ fashion enthusiasts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span>Unsubscribe anytime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default NewsletterSection;
