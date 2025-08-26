import React from 'react';
import { categories } from './ClothingData';
import bgImage from '../../../../assets/womens.webp';

const ClothingQuickNav = ({ visibleSections, selectedCategory, setSelectedCategory }) => {
  return (
    
     <section style={{ 
           padding: '48px 0',  
           backgroundImage: `url(${bgImage})`,
           backgroundColor: '#111827', // dark fallback
           backgroundBlendMode: 'overlay',
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           color: '#f9fafb'
         }}>
        {/* <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 1,
            }} /> */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .filter-tag {
          flex: 0 0 auto; /* Prevent shrinking, allows horizontal scroll */
          width: 120px; /* Default width */
          padding: 16px;
          background: #f3f4f6;
          color: #374151;
          border: 2px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
          text-align: center;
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

        /* Desktop: show 8 items per row */
        @media (min-width: 1024px) {
          .filter-tag {
            width: calc(100% / 8 - 16px);
          }
        }

        /* Mobile: 2 per row */
        @media (max-width: 640px) {
          .filter-tag {
            width: calc(100% / 2 - 12px);
          }
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div
          className={visibleSections.has('quick-nav') ? 'animate-fadeInUp' : ''}
          id="quick-nav"
          data-section
          style={{ opacity: visibleSections.has('quick-nav') ? 1 : 0 }}
        >
          <h2
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              textAlign: 'center',
              color: '#fbff09ff',
              marginBottom: '32px',
            }}
          >
           Sandy Toes, Sun-Kissed Looks
          </h2>

          {/* Horizontal scroll container */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              overflowX: 'auto',
              paddingBottom: '12px',
              scrollbarWidth: 'thin',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {categories.slice(1).map((category, index) => (
              <button
                key={category.value}
                className={`filter-tag ${
                  selectedCategory === category.value ? 'active' : ''
                }`}
                onClick={() => {
                  setSelectedCategory(category.value);
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    marginBottom: '4px',
                  }}
                >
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
