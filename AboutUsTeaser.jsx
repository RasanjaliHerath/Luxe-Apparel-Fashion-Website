import React, { useState, useEffect, useRef } from 'react';
import { FaStar, FaBullseye, FaHeadset } from 'react-icons/fa';

const AboutUsTeaser = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <FaStar />,
      title: 'Curated Excellence',
      description: 'Handpicked luxury pieces from the world\'s finest designers'
    },
    {
      icon: <FaBullseye />,
      title: 'Unmatched Quality',
      description: 'Every item meets our rigorous standards of craftsmanship'
    },
    {
      icon: <FaHeadset />,
      title: 'Premium Support',
      description: 'Dedicated customer service for a seamless luxury shopping experience'
    }
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        padding: '100px 20px',
        background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 100%)',
        position: 'relative',
        overflow: 'hidden',
        color: '#f5f5f5'
      }}
    >
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(50px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-50px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(50px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.3); }
            50% { box-shadow: 0 0 40px rgba(212, 175, 55, 0.6); }
          }
        `}
      </style>

      {/* Background Decorative Glow */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 4s ease-in-out infinite'
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 3s ease-in-out infinite',
        animationDelay: '1s'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: window.innerWidth >= 768 ? '1fr 1fr' : '1fr',
          gap: '80px',
          alignItems: 'center'
        }}>
          {/* Left Content */}
          <div style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? 'slideInLeft 0.8s ease-out' : 'none'
          }}>
            <div>
              <div style={{
                display: 'inline-block',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                color: '#facc15',
                padding: '8px 20px',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                marginBottom: '24px'
              }}>
                ✨ Why Choose LUXE
              </div>
              
              <h2 style={{
                fontSize: '3.5rem',
                fontWeight: '700',
                color: '#fff',
                lineHeight: '1.2',
                marginBottom: '24px'
              }}>
                We Deliver 
                <span style={{
                  background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'block'
                }}>
                  Excellence
                </span>
              </h2>
              
              <p style={{
                fontSize: '1.2rem',
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: '1.8',
                marginBottom: '32px'
              }}>
                At LUXE, we don't just sell fashion—we curate experiences. Every piece in our collection 
                represents the pinnacle of craftsmanship, style, and luxury that you deserve.
              </p>
              
              <a
                href="/about"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#d4af37',
                  color: '#000',
                  padding: '16px 32px',
                  borderRadius: '30px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(212, 175, 55, 0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#facc15';
                  e.target.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#d4af37';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Learn More About Us →
              </a>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div style={{
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? 'slideInRight 0.8s ease-out 0.2s both' : 'none'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {features.map((feature, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: '#1f1f1f',
                    padding: '32px',
                    borderRadius: '20px',
                    boxShadow: hoveredCard === index 
                      ? '0 20px 50px rgba(0, 0, 0, 0.5)' 
                      : '0 10px 30px rgba(0, 0, 0, 0.3)',
                    border: '1px solid rgba(212, 175, 55, 0.15)',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                    transform: hoveredCard === index ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                    animation: isVisible ? `fadeInUp 0.6s ease-out ${0.3 + index * 0.1}s both` : 'none'
                  }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                    <div style={{
                      fontSize: '2.5rem',
                      width: '60px',
                      height: '60px',
                      backgroundColor: hoveredCard === index ? '#d4af37' : '#facc15',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.3s ease',
                      transform: hoveredCard === index ? 'scale(1.1) rotate(5deg)' : 'scale(1)'
                    }}>
                      {feature.icon}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '1.3rem',
                        fontWeight: '700',
                        color: hoveredCard === index ? '#facc15' : '#fff',
                        marginBottom: '8px',
                        transition: 'color 0.3s ease'
                      }}>
                        {feature.title}
                      </h3>
                      
                      <p style={{
                        fontSize: '1rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        lineHeight: '1.6',
                        margin: 0
                      }}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsTeaser;
