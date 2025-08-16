import React from 'react';
import bgImage from '../../assets/Care.webp'; // adjust path and extension

const HeroSection = () => (
  <div
    style={{
      position: 'relative',
      color: '#ffffff',
      padding: '120px 20px 80px',
      textAlign: 'center',
      overflow: 'hidden',
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      // fallback color if image fails to load
      backgroundColor: '#1a1a1a',
    }}
  >
    {/* Overlay gradient for better text contrast */}
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background:
          'linear-gradient(135deg, rgba(26, 26, 26, 0.8) 0%, rgba(45, 45, 45, 0.8) 100%), radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
    <div
      style={{
        position: 'relative',
        maxWidth: '800px',
        margin: '0 auto',
        zIndex: 2,
      }}
    >
      <h1
        style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2',
        }}
      >
        Care Instructions
      </h1>
      <p
        style={{
          fontSize: '1.25rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto 40px',
        }}
      >
        Preserve the beauty and longevity of your luxury fashion with our expert care guidelines
      </p>
    </div>
  </div>
);

export default HeroSection;
