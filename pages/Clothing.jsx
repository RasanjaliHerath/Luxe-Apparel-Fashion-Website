import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import bgImage from "../assets/clothing.webp";
import CategoryNavigation from '../components/Clothing/CategoryNavigation';

import './Clothing.css'; // You can keep general styles here, but responsiveness is inline

const Clothing = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [scrollY, setScrollY] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const observerRef = useRef(null);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Window resize: track width for responsiveness
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Intersection Observer
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-section]').forEach(section => {
      observerRef.current?.observe(section);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const isMobile = windowWidth <= 768;

  // Internal Component: Hero Section
  const HeroSection = () => (
    <section
      style={{
        position: 'relative',
        height: '80vh',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #9ca7b6ff 0%, #615353ff 50%, #f5e16fff 100%)'
      }}
    >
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
          transform: `translateY(${scrollY * 0.3}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.3) 100%)',
        }}
      />

      {/* Floating Elements */}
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
          opacity: 1,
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
          opacity: 1,
          animationDelay: '1s',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 20,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: isMobile ? 'flex-start' : 'flex-start',
        }}
      >
        <div
          className={visibleSections.has('hero') ? 'animate-slideInLeft' : ''}
          id="hero"
          data-section
          style={{
            maxWidth: isMobile ? '100%' : '600px',
            opacity: visibleSections.has('hero') ? 1 : 0,
            padding: isMobile ? '0 16px' : '0',
            transition: 'opacity 0.5s ease, max-width 0.3s ease, padding 0.3s ease',
          }}
        >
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
            <span style={{ display: 'block' }} className="gradient-text">
              Fashion
            </span>
          </h1>
         <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            marginBottom: '22px',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            Discover our complete fashion collections for Women, Men, Kids, and Unisex styles.
            From casual wear to formal attire, find your perfect look.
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
        </div>
      </div>
    </section>
  );

  // Internal Component: Call to Action
  const CallToAction = () => (
    <section
      style={{
        padding: '64px 0',
        background: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
        <h3
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#ffffff',
            marginBottom: '16px',
          }}
        >
          Ready to Find Your Perfect Style?
        </h3>
        <p
          style={{
            fontSize: '1.125rem',
            color: '#d1d5db',
            marginBottom: '32px',
          }}
        >
          Explore our complete collection across all categories and discover fashion that speaks to you.
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <button
            style={{
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#000',
              fontWeight: '600',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '16px',
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 10px 25px rgba(245, 158, 11, 0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Browse All Categories
          </button>
          <button
            style={{
              padding: '16px 32px',
              background: 'transparent',
              color: '#f59e0b',
              fontWeight: '600',
              border: '2px solid #f59e0b',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontSize: '16px',
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#f59e0b';
              e.target.style.color = '#000';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#f59e0b';
            }}
          >
            Contact Our Stylists
          </button>
        </div>
      </div>
    </section>
  );

  return (
    <div>
      <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
        <HeroSection />
        <CategoryNavigation />
      </div>
      {/* <CallToAction /> */}
    </div>
  );
};

export default Clothing;
