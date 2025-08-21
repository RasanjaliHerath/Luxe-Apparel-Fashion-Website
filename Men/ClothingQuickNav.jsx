import React from 'react';
import { categories } from './ClothingData';

const ClothingQuickNav = ({ visibleSections, selectedCategory, setSelectedCategory }) => {
  return (
    <section style={{ padding: '48px 0', background: '#0b0b0cff' }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .filter-tag {
          padding: 8px 16px;
          background: #1f2937;
          color: #f3f4f6;
          border: 2px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
        }
        .filter-tag:hover {
          background: #f59e0b;
          color: #000;
          transform: scale(1.05);
        }
        .filter-tag.active {
          background: #f59e0b;
          color: #000;
          border-color: #d97706;
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div
          className={visibleSections.has('quick-nav') ? 'animate-fadeInUp' : ''}
          id="quick-nav"
          data-section
          style={{ opacity: visibleSections.has('quick-nav') ? 1 : 0 }}
        >
          <h2 style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            textAlign: 'center', 
            color: '#f3f4f6', 
            marginBottom: '32px' 
          }}>
            Shop by Category
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', 
            gap: '16px' 
          }}>
            {categories.slice(1).map((category, index) => (
              <button
                key={category.value}
                className={`filter-tag ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category.value);
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  padding: '16px',
                  textAlign: 'center',
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '4px' }}>
                  {category.count}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: '600' }}>
                  {category.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClothingQuickNav;
