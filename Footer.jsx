import React, { useState } from "react";
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
  import { Link } from 'react-router-dom';

export function Footer() {
  const [email, setEmail] = useState("");

  const handleJoinClick = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email.");
      return;
    }
    // Here you can add your EmailJS or API integration logic
    alert(`Thanks for joining with email: ${email}`);
    setEmail("");
  };

  return (
    <footer className="bg-black text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-amber-400 rounded-sm flex items-center justify-center">
                <span className="text-black font-bold text-sm">L</span>
              </div>
              <span className="text-xl font-bold text-white tracking-wide">LUXE</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Elevating your style with premium fashion collections from the world's most prestigious brands.
            </p>

            {/* EXCLUSIVE UPDATE */}
            <h4 className="font-semibold text-amber-400 uppercase mb-4">EXCLUSIVE UPDATE</h4>
            <form onSubmit={handleJoinClick} className="flex max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-4 py-2 rounded-l-md text-black focus:outline-none"
                required
              />
              <button
                type="submit"
                className="bg-amber-400 hover:bg-amber-500 transition-colors px-4 py-2 rounded-r-md font-semibold"
              >
                Join
              </button>
            </form>

            {/* Social Icons below (optional here, but user asked after Connect) */}
            {/* We will add social icons after Connect section below */}
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-semibold mb-6 text-amber-400 uppercase tracking-wide">Collections</h4>
        

<ul className="space-y-3">
  <li>
    <Link to="/clothing" className="text-gray-300 hover:text-white transition-colors">
      Premium Clothing
    </Link>
  </li>
  <li>
    <Link to="/footwear" className="text-gray-300 hover:text-white transition-colors">
      Designer Footwear
    </Link>
  </li>
  <li>
    <Link to="/accessories" className="text-gray-300 hover:text-white transition-colors">
      Luxury Accessories
    </Link>
  </li>
  <li>
    {/* <Link to="/new-arrivals" className="text-gray-300 hover:text-white transition-colors">
      New Arrivals
    </Link> */}
  </li>
  {/* <li>
    <Link to="/sale-items" className="text-gray-300 hover:text-white transition-colors">
      Sale Items
    </Link> 
  </li>*/}
</ul>

          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-semibold mb-6 text-amber-400 uppercase tracking-wide">Customer Care</h4>
       

<ul className="space-y-3">
  <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
  <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Support</Link></li>
  <li><Link to="/sizeguide" className="text-gray-300 hover:text-white transition-colors">Size Guide</Link></li>
  {/* <li><Link to="/shipping" className="text-gray-300 hover:text-white transition-colors">Shipping & Returns</Link></li> */}
  <li><Link to="/care" className="text-gray-300 hover:text-white transition-colors">Care Instructions</Link></li>
</ul>

          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-6 text-amber-400 uppercase tracking-wide">Connect</h4>
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-3 text-amber-400 flex-shrink-0" />
                <span className="text-sm">Fifth Avenue, Kandy</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-5 w-5 mr-3 text-amber-400 flex-shrink-0" />
                <span className="text-sm">+94 (52) 1234569</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-5 w-5 mr-3 text-amber-400 flex-shrink-0" />
                <span className="text-sm">hello@luxe.com</span>
              </div>
            </div>

            {/* FOLLOW Section */}
            <h4 className="font-semibold mt-8 mb-4 text-amber-400 uppercase tracking-wide">FOLLOW</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors p-2 rounded-full hover:bg-gray-800">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors p-2 rounded-full hover:bg-gray-800">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors p-2 rounded-full hover:bg-gray-800">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors p-2 rounded-full hover:bg-gray-800">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 IDET (Private) Limited. All rights reserved.
            </p>
           

<div className="flex flex-wrap gap-6">
  <Link to="/privacy-policy" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
    Privacy Policy
  </Link>
  {/* <Link to="/terms-of-service" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
    Terms of Service
  </Link> */}
  {/* <Link to="/cookie-settings" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
    Cookie Settings
  </Link> */}
  <Link to="/accessibility" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
    Accessibility
  </Link>
</div>

          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
