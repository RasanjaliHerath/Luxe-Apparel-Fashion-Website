import { motion } from "framer-motion";
import { Star, Heart } from "lucide-react";
import Badge from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import ImageWithFallback from "../../components/ui/ImageWithFallback";

export default function ProductCard({ product, index, liked, onToggleLike }) {
  return (
    <motion.div
      className="group bg-gray-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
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
              liked ? "bg-red-500 hover:bg-red-600 text-white" : "bg-gray-800/90 hover:bg-gray-700 text-white"
            }`}
            onClick={() => onToggleLike(product.id)}
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-400">{product.brand}</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="text-sm text-gray-300 font-medium">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>
        </div>

        <h3 className="font-medium text-white mb-3 text-lg line-clamp-2">{product.name}</h3>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="font-medium text-xl text-white">{product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-500 line-through text-base">{product.originalPrice}</span>
            )}
          </div>
          {product.originalPrice && (
            <span className="text-green-400 text-sm font-medium bg-green-900/30 px-2 py-1 rounded-full">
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
          <span className="text-sm text-gray-400">Finish:</span>
          <div className="flex gap-2">
            {product.colors.slice(0, 3).map((color, idx) => (
              <div
                key={idx}
                className={`w-6 h-6 rounded-full border-2 border-gray-700 ${
                  color === "black"
                    ? "bg-black"
                    : color === "brown"
                    ? "bg-amber-800"
                    : color === "burgundy"
                    ? "bg-red-900"
                    : color === "gold"
                    ? "bg-yellow-400"
                    : color === "silver"
                    ? "bg-gray-400"
                    : color === "rose-gold"
                    ? "bg-pink-400"
                    : color === "platinum"
                    ? "bg-gray-200"
                    : color === "white-gold"
                    ? "bg-yellow-100"
                    : color === "tortoiseshell"
                    ? "bg-amber-600"
                    : color === "tan"
                    ? "bg-yellow-600"
                    : color === "white"
                    ? "bg-white"
                    : color === "cream"
                    ? "bg-yellow-100"
                    : "bg-gray-800"
                }`}
              />
            ))}
          </div>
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
