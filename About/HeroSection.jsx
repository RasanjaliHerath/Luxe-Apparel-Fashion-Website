import React from 'react';
import HeroImage from '../../assets/About.webp';

const HeroSection = ({ scrollY, visibleSections }) => {
  return (
    <section style={{
      position: 'relative',
      height: '80vh',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d1810 50%, #1a1a1a 100%)'
    }}>
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${HeroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.3,
          transform: `translateY(${scrollY * 0.3}px)`
        }}
      />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 100%)'
      }} />
      
      {/* Floating Elements */}
      <div className="animate-float" style={{
        position: 'absolute',
        top: '100px',
        right: '100px',
        width: '24px',
        height: '24px',
        background: '#d4af37',
        borderRadius: '50%',
        opacity: 0.6
      }} />
      <div className="animate-float" style={{
        position: 'absolute',
        top: '200px',
        left: '80px',
        width: '16px',
        height: '16px',
        background: '#d4af37',
        borderRadius: '50%',
        opacity: 0.4,
        animationDelay: '1s'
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
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #d4af37, #b8941f)',
            color: '#000',
            fontWeight: '700',
            borderRadius: '50px',
            marginBottom: '32px',
            fontSize: '14px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          }}>
            About LUXE
          </div>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#ffffff',
            marginBottom: '24px',
            lineHeight: '1.1'
          }}>
            Defining Luxury
            <span style={{ 
              display: 'block',
              background: 'linear-gradient(135deg, #d4af37, #b8941f)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Across Fashion</span>
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            marginBottom: '32px',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            From exquisite clothing and premium footwear to exclusive accessories, 
            LUXE represents the pinnacle of fashion excellence across three distinguished divisions.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <div style={{ color: '#d4af37' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>27+</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Years Excellence</span>
            </div>
            <div style={{ color: '#d4af37' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>3</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Fashion Divisions</span>
            </div>
            <div style={{ color: '#d4af37' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>25+</span>
              <span style={{ display: 'block', fontSize: '0.875rem', color: '#d1d5db' }}>Countries Served</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 