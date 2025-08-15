import React from 'react';
import bgImage from '../assets/clothing.webp';


const ClothingHero = ({ visibleSections, scrollY }) => {
  return (
    <section style={{
      position: 'relative',
      height: '70vh',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #1f2937 0%, #000000 50%, #92400e 100%)'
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
      `}</style>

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
          opacity: 0.4,
         
        }}
      />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
       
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
        opacity: 0.6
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
        animationDelay: '1s'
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
        animationDelay: '2s'
      }} />

      <div style={{
        position: 'relative',
        zIndex: 20,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        height: '100%',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className={visibleSections.has('hero') ? 'animate-slideInLeft' : ''} 
             id="hero" 
             data-section
             style={{ maxWidth: '600px', opacity: visibleSections.has('hero') ? 1 : 0 }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 20px',
            background: '#f59e0b',
            color: '#000',
            fontWeight: '600',
            borderRadius: '25px',
            marginBottom: '24px'
          }}>
            Premium Clothing Collection
          </div>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#ffffff',
            marginBottom: '24px',
            lineHeight: '1.1'
          }}>
            Luxury
            <span style={{ display: 'block' }} className="gradient-text">Clothing</span>
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            marginBottom: '32px',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
           Discover our complete fashion collections for Women, Men, Kids, and Unisex styles. From casual wear to formal attire, find your perfect look.

          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '32px' }}>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>4</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Main Categories</span>
            </div>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>50+</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Subcategories</span>
            </div>
            <div style={{ color: '#f59e0b' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>1000+</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Products</span>
            </div>
          </div>
          <button 
            className="luxury-button"
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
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
