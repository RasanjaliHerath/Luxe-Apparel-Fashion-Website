import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Badge from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import ImageWithFallback from "../../components/ui/ImageWithFallback";

export default function ProductCard({ product, index, liked, onToggleLike }) {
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

  // ✅ Helper: calculate save %
  const getSavePercentage = () => {
    if (product.originalprice && Number(product.originalprice) > Number(product.price)) {
      return Math.round(((Number(product.originalprice) - Number(product.price)) / Number(product.originalprice)) * 100);
    }
    return null;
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
          src={product.image ? `http://localhost/fa_web/${product.image}` : "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* ✅ Show badge only if New or Sale */}
{/* ✅ Top-left labels (New, Sale) */}
{product.label && (
  <div className="absolute top-4 left-4 flex flex-col space-y-1">
    {(Array.isArray(product.label)
      ? product.label
      : String(product.label).split(",") // force string if it's not already
    )
      .map((lbl) => (typeof lbl === "string" ? lbl.trim() : ""))
      .filter((lbl) => lbl && lbl !== "Regular")
      .map((lbl, i) => (
        <Badge
          key={i}
          className={`text-white font-semibold px-2 py-1 rounded-md ${
            lbl === "New"
              ? "bg-green-600"
              : lbl === "Sale"
              ? "bg-red-600"
              : "bg-gray-600"
          }`}
        >
          {lbl}
        </Badge>
      ))}
  </div>
)}


{/* ✅ Top-right Trending badge */}
{product.is_trending === "Trending" && (
  <span className="absolute top-4 right-4 bg-orange-600 text-white text-xs px-2 py-1 rounded-md">
    🔥 Trending
  </span>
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
            <span
              className={`px-2 py-1 text-xs border rounded-full ${getStockBadgeColor(product.stock)}`}
            >
              {product.stock}
            </span>
          )}
        </div>

        <h3 className="font-medium text-black mb-3 text-lg line-clamp-2">{product.name}</h3>

        {/* ✅ Price, Original Price & Save % */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="font-medium text-xl text-black">Rs.{product.price}</span>
            {product.originalprice && Number(product.originalprice) > 0 && (
              <span className="text-gray-400 line-through text-base">
                Rs.{product.originalprice}
              </span>
            )}
          </div>

          {getSavePercentage() && (
            <span className="text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded-full">
              Save {getSavePercentage()}%
            </span>
          )}
        </div>

        {/* Buy button */}
        <div className="flex items-center gap-2">
          <button
            style={{
              padding: "6px 12px",
              backgroundColor: "#eb130bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={() => {
              const phoneNumber = "YOUR_PHONE_NUMBER";
              const message = encodeURIComponent("Hello, I want to buy this product.");
              const url = `https://wa.me/${phoneNumber}?text=${message}`;
              window.open(url, "_blank");
            }}
          >
            Buy
          </button>
        </div>
      </div>
    </motion.div>
  );
}
