// src/pages/AllCategories.jsx
import React from 'react';
import KidsClothing from './KidsClothing';
import WomenClothing from './WomenClothing';
import MenClothing from './MenClothing';
import UnisexClothing from './UnisexClothing';

function AllCategories() {
  return (
    <div className="space-y-16 px-4 sm:px-6 lg:px-8 py-10">
      <WomenClothing />
      <MenClothing />
      <KidsClothing />
      <UnisexClothing />
    </div>
  );
}

export default AllCategories;
