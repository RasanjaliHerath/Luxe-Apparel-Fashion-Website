import React from "react";

const ProductListItem = ({ product, addToCart }) => {
  // Fix image URL
  const baseURL = "http://localhost/fa_web/";
  const imageURL = product.image?.startsWith("http")
    ? product.image
    : `${baseURL}${product.image}`;

  // Normalize label
 // Ensure label is an array
const labels = Array.isArray(product.label)
  ? product.label
  : product.label
  ? product.label.split(",")
  : [];

    const isTrending = product.is_trending === "Trending";
// Then check for New / Sale
const isNew = labels.map(l => l.toLowerCase()).includes("new");
const isSale = labels.map(l => l.toLowerCase()).includes("sale");


  // Ensure price values
  const price = Number(product.price) || 0;
  const originalPrice =
    product.originalprice && Number(product.originalprice) > 0
      ? Number(product.originalprice)
      : null;

  return (
    <div className="flex bg-white shadow-md rounded-lg overflow-hidden mb-4 hover:scale-[1.01] transition">
      <style>{`
        .badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }
        .badge-new {
          background: #10b981;
          color: white;
        }
        .badge-sale {
          background: #ef4444;
          color: white;
        }
        .badge-brand {
          background: #e5e7eb;
          color: #374151;
        }
        .badge-stock {
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 8px;
          text-transform: capitalize;
        }
        .stock-in {
          background: #d1fae5;
          color: #065f46;
        }
        .stock-low {
          background: #fef3c7;
          color: #92400e;
        }
        .stock-out {
          background: #fee2e2;
          color: #991b1b;
        }
      `}</style>

{/* Product Image + Labels */}
<div className="
  w-1/4 
  relative flex items-center justify-center 
  bg-white overflow-hidden 
  aspect-[3/4]   /* default (mobile: taller) */
  md:aspect-[2/3] /* medium screens: a bit shorter */
  lg:aspect-[3/5] /* large screens: reduce height */
  xl:aspect-[1/1] /* extra large screens: square */
">
  <img
    src={imageURL}
    alt={product.name}
    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
  />


 {isTrending && (
          <span className="absolute top-2 right-2 bg-orange-600 text-white text-xs px-2 py-1 rounded-md">
            🔥 Trending
          </span>
        )}



        {/* Labels */}
        {/* Labels */}
<div className="absolute top-2 left-2 flex flex-col gap-1">
  {isNew && <span className="badge badge-new">NEW</span>}
  {isSale && <span className="badge badge-sale">SALE</span>}
</div>

      </div>

      {/* Product Info */}
      <div className="w-2/3 p-4 flex flex-col justify-between">
        <div>
          {/* Brand + Stock */}
          <div className="flex justify-between items-center mb-2">
            {product.brand && (
              <span className="badge badge-brand">{product.brand}</span>
            )}
            {product.stock && (
              <span
                className={`badge-stock ${
                  product.stock === "In Stock"
                    ? "stock-in"
                    : product.stock === "Low Stock"
                    ? "stock-low"
                    : "stock-out"
                }`}
              >
                {product.stock}
              </span>
            )}
          </div>

          {/* Product Name */}
          <h2 className="text-lg font-semibold text-gray-900 mb-2 hover:text-yellow-500 transition cursor-pointer">
            {product.name}
          </h2>

          {/* Price Section */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-lg font-bold text-gray-900">
              Rs.{price}
            </span>
            {originalPrice && (
              <>
                <span className="text-sm line-through text-gray-500">
                  Rs.{originalPrice}
                </span>
                <span className="text-sm text-green-600 font-medium">
                  Save Rs.{originalPrice - price}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Buy Button */}
        <div className="mt-3">
          <button
            onClick={() => {
              const phoneNumber = "YOUR_PHONE_NUMBER";
              const message = encodeURIComponent(
                `Hello, I want to buy this product: ${product.name}`
              );
              const url = `https://wa.me/${phoneNumber}?text=${message}`;
              window.open(url, "_blank");
            }}
            className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded hover:bg-red-700 transition"
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductListItem;
