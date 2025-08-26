import React from 'react';
import { clothingProducts, categories, brands } from './ClothingData';
import bgImage from '../../../assets/unisex.webp';

const ClothingHero = ({ visibleSections, scrollY }) => {
  return (
    <section
      style={{
        position: 'relative',
        height: '80vh',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #1f2937 0%, #000000 50%, #92400e 100%)'
      }}
    >
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .gradient-text {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .luxury-button {
          padding: 12px 24px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: #000;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .luxury-button:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }

        /* Responsive styles */
        @media (max-width: 1024px) {
          section {
            height: auto !important;
            padding: 60px 20px;
          }
          h1 {
            font-size: 3rem !important;
          }
        }
        @media (max-width: 768px) {
          section {
            height: auto !important;
            padding: 40px 15px;
          }
          h1 {
            font-size: 2.5rem !important;
          }
          p {
            font-size: 1rem !important;
          }
          .luxury-button {
            padding: 10px 20px;
            font-size: 0.9rem;
          }
          /* Hide or reposition floating elements for smaller screens */
          .animate-float {
            display: none;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 2rem !important;
          }
          p {
            font-size: 0.9rem !important;
          }
          .luxury-button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* Background Image */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 1
        }}
      />
      {/* Dark Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.3) 100%)'
        }}
      />

      {/* Floating Elements (hidden on mobile) */}
      <div
        className="animate-float"
        style={{
          position: 'absolute',
          top: '80px',
          right: '80px',
          width: '24px',
          height: '24px',
          background: '#f59e0b',
          borderRadius: '50%',
          opacity: 0.6
        }}
      />
      <div
        className="animate-float"
        style={{
          position: 'absolute',
          top: '160px',
          left: '80px',
          width: '16px',
          height: '16px',
          background: '#f59e0b',
          borderRadius: '50%',
          opacity: 0.4,
          animationDelay: '1s'
        }}
      />
      <div
        className="animate-float"
        style={{
          position: 'absolute',
          bottom: '160px',
          right: '160px',
          width: '20px',
          height: '20px',
          background: '#f59e0b',
          borderRadius: '50%',
          opacity: 0.5,
          animationDelay: '2s'
        }}
      />

      {/* Hero Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          height: '100%',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div
          className={visibleSections.has('hero') ? 'animate-slideInLeft' : ''}
          id="hero"
          data-section
          style={{
            maxWidth: '600px',
            opacity: visibleSections.has('hero') ? 1 : 0
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              background: '#f59e0b',
              color: '#000',
              fontWeight: '600',
              borderRadius: '25px',
              marginBottom: '24px'
            }}
          >
            Premium Unisex Collection
          </div>
          <h1
            style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              color: '#ffffff',
              marginBottom: '24px',
              lineHeight: '1.1'
            }}
          >
            Unisex
            <span style={{ display: 'block' }} className="gradient-text">
              Luxury Clothing
            </span>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#d1d5db',
              marginBottom: '32px',
              maxWidth: '500px',
              lineHeight: '1.6'
            }}
          >
            Discover timeless, inclusive designs crafted for everyone.  
            From everyday essentials to standout statement pieces — fashion without boundaries.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '32px',
              marginBottom: '32px'
            }}
          >
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                {clothingProducts.length}
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  color: '#d1d5db'
                }}
              >
                Premium Pieces
              </span>
            </div>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                {brands.length}
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  color: '#d1d5db'
                }}
              >
                Top Brands
              </span>
            </div>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                {categories.length - 1}
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  color: '#d1d5db'
                }}
              >
                Collections
              </span>
            </div>
          </div>
          <button
            className="luxury-button"
            onClick={() =>
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Explore Collection
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClothingHero;
