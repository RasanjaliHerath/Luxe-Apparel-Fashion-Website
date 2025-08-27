import { motion } from "framer-motion";
import { Star, Heart } from "lucide-react";
import Badge from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import ImageWithFallback from "../../components/ui/ImageWithFallback";

export default function ProductCard({ product, index, liked, onToggleLike }) {
  // Helper function to get stock badge color
  const getStockBadgeColor = (stock) => {
    switch (stock) {
      case "In Stock":
        return "bg-green-100 text-green-700 border-green-200";
      case "Low Stock":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Out of Stock":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <motion.div
      className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {product.isNew && (
          <Badge className="absolute top-4 left-4 bg-amber-400 text-black hover:bg-amber-500">
            NEW
          </Badge>
        )}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="icon"
            className={`rounded-full transition-all duration-300 ${
              liked ? "bg-red-500 hover:bg-red-600 text-white" : "bg-white/90 hover:bg-white text-black"
            }`}
            onClick={() => onToggleLike(product.id)}
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="p-6">
        {/* Brand + Stock Badge */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-500">{product.brand}</span>
          {product.stock && (
            <span className={`px-2 py-1 text-xs border rounded-full ${getStockBadgeColor(product.stock)}`}>
              {product.stock}
            </span>
          )}
        </div>

        <h3 className="font-medium text-black mb-3 text-lg line-clamp-2">{product.name}</h3>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="font-medium text-xl text-black">Rs.{product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-base">Rs.{product.originalPrice}</span>
            )}
          </div>
          {product.originalPrice && (
            <span className="text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded-full">
              Save{" "}
              {Math.round(
                ((parseFloat(product.originalPrice.replace(/[^\d.]/g, "")) -
                  parseFloat(product.price.replace(/[^\d.]/g, ""))) /
                  parseFloat(product.originalPrice.replace(/[^\d.]/g, ""))) *
                  100
              )}
              %
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div style={{
            display: 'flex',
            gap: '4px',
            animation: 'fadeIn 0.3s ease'
          }}>
            <button
              style={{
                padding: '6px 12px',
                backgroundColor: '#eb130bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
              onClick={() => {
                const phoneNumber = 'YOUR_PHONE_NUMBER';
                const message = encodeURIComponent('Hello, I want to buy this product.');
                const url = `https://wa.me/${phoneNumber}?text=${message}`;
                window.open(url, '_blank');
              }}
            >
              Buy
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
