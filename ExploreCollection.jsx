import React, { useState } from "react";
import ClothingPage from "./Clothing";
import FootwearPage from "./FootwearPage";
import AccessoriesPage from "./AccessoriesPage";

const ExploreCollection = () => {
  const [activeTab, setActiveTab] = useState("clothing");

  return (
    <div className="p-6">
      {/* <h1 className="text-4xl font-bold mb-6">Explore Collection</h1> */}

      {/* Tabs or Buttons to switch between sections */}
      <div className="flex gap-4 mb-6 items-center justify-center">
        <button
          onClick={() => setActiveTab("clothing")}
          className={`px-4 py-2 font-semibold rounded ${
            activeTab === "clothing" ? "bg-yellow-400 text-black" : "bg-gray-200"
          }`}
        >
          Clothing
        </button>
        <button
          onClick={() => setActiveTab("footwear")}
          className={`px-4 py-2 font-semibold rounded ${
            activeTab === "footwear" ? "bg-yellow-400 text-black" : "bg-gray-200"
          }`}
        >
          Footwear
        </button>
        <button
          onClick={() => setActiveTab("accessories")}
          className={`px-4 py-2 font-semibold rounded ${
            activeTab === "accessories" ? "bg-yellow-400 text-black" : "bg-gray-200"
          }`}
        >
          Accessories
        </button>
      </div>

      {/* Show the active page */}
      <div>
        {activeTab === "clothing" && <ClothingPage />}
        {activeTab === "footwear" && <FootwearPage />}
        {activeTab === "accessories" && <AccessoriesPage />}
      </div>
    </div>
  );
};

export default ExploreCollection;
