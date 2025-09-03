import React, { useEffect, useState } from 'react';
import bgImage from '../../../../assets/kids.webp';

const ClothingQuickNav = ({ visibleSections, selectedCategory, setSelectedCategory, products }) => {
  const [categories, setCategories] = useState([]);

  // Generate unique categories dynamically from products
  useEffect(() => {
    if (products && products.length > 0) {
      const uniqueCategories = Array.from(
        new Set(products.map((p) => p.category).filter(Boolean))
      ).map((cat) => {
        const count = products.filter((p) => p.category === cat).length;
        return { label: cat, value: cat, count };
      });

      setCategories(uniqueCategories);
    }
  }, [products]);

  return (
    <section style={{ padding: '48px 0', position: 'relative' }}>
      {/* Background Image */}
      <img
        src={bgImage}
        alt=""
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />

      {/* Content overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
        }}
      >
        <div
          className={visibleSections.has('quick-nav') ? 'animate-fadeInUp' : ''}
          id="quick-nav"
          data-section
          style={{ opacity: visibleSections.has('quick-nav') ? 1 : 1}}
        >
        <h2
  style={{
    fontSize: '3rem',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffb10a',
    textShadow: '1px 1px 4px rgba(0,0,0,0.5)',
    marginBottom: '32px',
   
    display: 'block', // ensure it takes full width
    width: '100%',    // make it span the container
    padding: '8px 16px',
    borderRadius: '8px',
    marginLeft: 'auto',   // auto margins for proper centering
    marginRight: 'auto',
  }}
>
  Little Gents’ Style
</h2>


          {/* Scrollable categories */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch',
              paddingBottom: '8px',
             
              borderRadius: '8px',
              padding: '8px',
            }}
          >
            {categories.map((category, index) => (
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
                <div
                  style={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    color: '#03021bff', // make text visible
                  }}
                >
                  {category.count}
                </div>
                <div
                  style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#060122ff', // make text visible
                  }}
                >
                  {category.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inline styles */}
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
          background: #fffcfbfd;
          color: #04021dff;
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

        @media (min-width: 1024px) { .filter-tag { width: calc(100% / 8 - 12px); } }
        @media (max-width: 640px) { .filter-tag { width: calc(100% / 2 - 12px); } }
      `}</style>
    </section>
  );
};

export default ClothingQuickNav;
