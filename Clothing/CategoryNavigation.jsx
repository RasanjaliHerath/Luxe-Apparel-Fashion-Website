import React, { useState } from "react";
import { Button } from "../ui/button";
import ImageWithFallback from "../ui/ImageWithFallback";
import { motion } from "framer-motion";
import { ArrowRight, Crown } from "lucide-react";

import KidsClothing from '../../pages/KidsClothing';
import WomenClothing from '../../pages/WomenClothing';
import MenClothing from '../../pages/MenClothing';
import UnisexClothing from '../../pages/UnisexClothing';
import womenimage from '../../assets/womens.webp';
import menimage from '../../assets/mens.webp';
import kidsimage from '../../assets/kids.webp';
import uniseximage from '../../assets/unisex.webp';
//womens.webp

import { useNavigate } from 'react-router-dom';


function CategoryCard({ title, image, subtitle, badge, id, onShopNow }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
        <div className="absolute top-6 left-6">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-black px-4 py-2 rounded-full font-medium text-sm">
            <Crown className="w-4 h-4" />
            {badge}
          </div>
        </div>

        <div className="absolute bottom-2 left-6 right-6">
          <h3 className="text-3xl font-medium text-white mb-3">{title}</h3>
          <p className="text-white/90 text-base mb-6 font-normal">{subtitle}</p>
          <Button
            onClick={() => onShopNow(id)}
            className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-3 font-medium transition-all duration-300 group-hover:scale-105"
            size="sm"
          >
            <span className="flex items-center gap-2">
              Shop Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryNavigation() {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const navigate = useNavigate();




  const categories = [
    {
      id: "women",
      title: "Women",
      image: womenimage,
      subtitle: "Trendy outfits & timeless fashion for her",
      badge: "Exclusive Styles",
    },
    {
      id: "men",
      title: "Men",
      image: menimage,
      subtitle: "Modern classics & bold looks for him",
      badge: "New Arrival",
    },
    {
      id: "kids",
      title: "Kids",
      image: kidsimage,
      subtitle: "Fun & stylish fashion for the little ones",
      badge: "Best Picks",
    },
    {
      id: "unisex",
      title: "Unisex",
      image: uniseximage,
      subtitle: "Gender-neutral styles for everyone",
      badge: "Inclusive Collection",
    },
  ];

  const handleExploreClick = () => {
    setShowAllCategories(!showAllCategories);
    setSelectedCategory(null);
  };

 const handleShopNowClick = (categoryId) => {
  navigate(`/${categoryId}`);
};

  const renderCategoryPage = () => {
    switch (selectedCategory) {
      case "women":
        return <WomenClothing />;
      case "men":
        return <MenClothing />;
      case "kids":
        return <KidsClothing />;
      case "unisex":
        return <UnisexClothing />;
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 mt-12">
            <WomenClothing />
            <MenClothing />
            <KidsClothing />
            <UnisexClothing />
          </div>
        );
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-black mb-6">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Discover our meticulously curated collections across fashion,
            footwear, and luxury accessories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <CategoryCard {...category} onShopNow={handleShopNowClick} />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button
            size="lg"
            onClick={handleExploreClick}
            className="bg-amber-400 hover:bg-amber-500 text-black font-medium px-12 py-4 text-base rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            {showAllCategories ? "Hide Categories" : "View All Categories"}
          </Button>
        </motion.div>

        {showAllCategories && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-16"
          >
            {renderCategoryPage()}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default CategoryNavigation;
