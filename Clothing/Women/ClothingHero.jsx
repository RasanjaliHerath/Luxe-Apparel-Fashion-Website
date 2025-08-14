import React from 'react';
import { clothingProducts, categories, brands } from './ClothingData';
import bgImage from '../../../assets/womens.webp';

const ClothingHero = ({ visibleSections, scrollY }) => {
  return (
    <section style={{
      position: 'relative',
      height: '80vh',
      overflow: 'hidden',
    }}>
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
        
        @media (max-width: 768px) {
          section {
            height: auto !important;
            padding: 60px 0;
          }
          h1 {
            font-size: 2.5rem !important;
          }
          p {
            font-size: 1rem !important;
          }
          .luxury-button {
            font-size: 0.9rem;
            padding: 10px 18px;
          }
        }

        @media (max-width: 480px) {
          h1 {
            font-size: 2rem !important;
          }
          .luxury-button {
            font-size: 0.8rem;
            padding: 8px 16px;
          }
        }
      `}</style>

      {/* Background Image */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 1,
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.3) 100%)',
        zIndex: 2
      }} />

      {/* Floating Elements */}
      <div className="animate-float" style={{
        position: 'absolute',
        top: '80px',
        right: '80px',
        width: '24px',
        height: '24px',
        background: '#f59e0b',
        borderRadius: '50%',
        opacity: 0.6,
        zIndex: 3,
      }} />
      <div className="animate-float" style={{
        position: 'absolute',
        top: '160px',
        left: '80px',
        width: '16px',
        height: '16px',
        background: '#f59e0b',
        borderRadius: '50%',
        opacity: 0.4,
        animationDelay: '1s',
        zIndex: 3,
      }} />
      <div className="animate-float" style={{
        position: 'absolute',
        bottom: '160px',
        right: '160px',
        width: '20px',
        height: '20px',
        background: '#f59e0b',
        borderRadius: '50%',
        opacity: 0.5,
        animationDelay: '2s',
        zIndex: 3,
      }} />

      {/* Hero Content */}
      <div style={{
        position: 'relative',
        zIndex: 4,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <div className={visibleSections.has('hero') ? 'animate-slideInLeft' : ''} 
             id="hero" 
             data-section
             style={{ maxWidth: '600px', opacity: visibleSections.has('hero') ? 1 : 0 }}>
          <div style={{
            display: 'inline-block',
            padding: '6px 20px',
            background: '#f59e0b',
            color: '#000',
            fontWeight: '600',
            borderRadius: '25px',
            marginBottom: '5px'
          }}>
            Women’s Fashion Collection
          </div>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#ffffff',
            marginBottom: '10px',
            lineHeight: '1.1'
          }}>
            Timeless
            <span style={{ display: 'block' }} className="gradient-text">Women's Wear</span>
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            marginBottom: '32px',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            Step into elegance with our curated women’s collection—featuring chic everyday looks, 
            power-ready workwear, and glamorous evening styles designed to make every moment unforgettable.
          </p>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            alignItems: 'center', 
            gap: '32px', 
            marginBottom: '32px' 
          }}>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{clothingProducts.length}</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Exclusive Pieces</span>
            </div>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{brands.length}</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Top Designers</span>
            </div>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{categories.length - 1}</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Categories</span>
            </div>
          </div>
          <button 
            className="luxury-button"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Shop the Collection
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClothingHero;
