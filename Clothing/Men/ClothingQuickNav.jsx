import React from 'react';
import { categories } from './ClothingData';

const ClothingQuickNav = ({ visibleSections, selectedCategory, setSelectedCategory }) => {
  return (
    <section
      style={{
        padding: '48px 0',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', // Rich dark gradient
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }

        .filter-tag {
          flex: 0 0 auto;
          width: 120px;
          padding: 16px;
          background: #1e293b;
          color: #e5e7eb;
          border: 1px solid #374151;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
          text-align: center;
          box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        }
        .filter-tag:hover {
          background: #f59e0b;
          color: #111827;
          transform: scale(1.07);
          box-shadow: 0 6px 12px rgba(0,0,0,0.5);
        }
        .filter-tag.active {
          background: #f59e0b;
          color: #111827;
          border-color: #d97706;
          box-shadow: 0 6px 14px rgba(0,0,0,0.6);
        }

        /* Desktop: 8 items per row */
        @media (min-width: 1024px) {
          .filter-tag {
            width: calc(100% / 8 - 12px);
          }
        }

        /* Mobile: 2 items per row */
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
              fontSize: '2.5rem',
              fontWeight: 'bold',
              textAlign: 'center',
              color: '#facc15', // Golden headline
              marginBottom: '32px',
            }}
          >
            Shop by Category
          </h2>

          {/* Scrollable horizontal flex container */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch',
              paddingBottom: '8px',
            }}
          >
            {categories.slice(1).map((category, index) => (
              <button
                key={category.value}
                className={`filter-tag ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(category.value);
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{ animationDelay: `${index * 100}ms` }}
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
                <div
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    letterSpacing: '0.5px',
                  }}
                >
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
