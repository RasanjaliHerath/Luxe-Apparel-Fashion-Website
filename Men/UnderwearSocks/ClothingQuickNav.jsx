import React, { useMemo } from 'react';
import bgImage from '../../../../assets/mens.webp';

const ClothingQuickNav = ({ visibleSections, selectedCategory, setSelectedCategory, products }) => {
  // Build categories dynamically from products
  const categoryWithCounts = useMemo(() => {
    if (!products || products.length === 0) return [];

    const categoryMap = {};
    products.forEach((p) => {
      if (p.category) {
        const key = p.category.trim().toLowerCase();
        if (!categoryMap[key]) {
          categoryMap[key] = { label: p.category, value: p.category, count: 0 };
        }
        categoryMap[key].count += 1;
      }
    });

    return Object.values(categoryMap);
  }, [products]);

  return (
    <section
      style={{
        padding: '48px 0',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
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

        @media (min-width: 1024px) {
          .filter-tag { width: calc(100% / 8 - 12px); }
        }
        @media (max-width: 640px) {
          .filter-tag { width: calc(100% / 2 - 12px); }
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div
          className={visibleSections.has('quick-nav') ? 'animate-fadeInUp' : ''}
          id="quick-nav"
          data-section
        >
          <h2
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              textAlign: 'center',
              color: '#ffb10aff',
              marginBottom: '32px',
            }}
          >
            The Foundation of Style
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
            {categoryWithCounts.map((category, index) => (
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
                style={{ animationDelay: `${index * 100}ms` }}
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
