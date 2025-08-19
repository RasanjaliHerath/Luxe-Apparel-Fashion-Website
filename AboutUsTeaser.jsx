import React, { useState, useEffect, useRef } from 'react';
import { FaStar, FaBullseye, FaHeadset } from 'react-icons/fa';

const AboutUsTeaser = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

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
        background: 'linear-gradient(135deg, #ffffff 0%, rgba(248, 245, 235, 0.3) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(50px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(50px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.3); }
            50% { box-shadow: 0 0 40px rgba(212, 175, 55, 0.6); }
          }
          
          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
          
          .animate-slide-in-left {
            animation: slideInLeft 0.8s ease-out;
          }
          
          .animate-slide-in-right {
            animation: slideInRight 0.8s ease-out;
          }
          
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          
          .animate-glow {
            animation: glow 2s ease-in-out infinite;
          }
        `}
      </style>

      {/* Background Decorative Elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 4s ease-in-out infinite'
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '10%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 3s ease-in-out infinite',
        animationDelay: '1s'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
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
            <div style={{
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'inline-block',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                color: '#f5c219ff',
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
                color: '#000000',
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
                color: 'rgba(0, 0, 0, 0.7)',
                lineHeight: '1.8',
                marginBottom: '32px'
              }}>
                At LUXE, we don't just sell fashion—we curate experiences. Every piece in our collection 
                represents the pinnacle of craftsmanship, style, and luxury that you deserve.
              </p>
              
              <p style={{
                fontSize: '1.1rem',
                color: 'rgba(0, 0, 0, 0.6)',
                lineHeight: '1.7',
                marginBottom: '40px'
              }}>
                From emerging designers to established fashion houses, we bring you the best the world 
                has to offer—because extraordinary should be your everyday.
              </p>
              
              <a 
                href="/about"
                style={{
                  display: 'inline-block',
                  backgroundColor: '#f0bf1eff',
                  color: '#ffffff',
                  padding: '16px 32px',
                  borderRadius: '30px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(212, 175, 55, 0.3)',
                  border: 'none',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#fac825ff';
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 15px 35px rgba(212, 175, 55, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#f5bc20ff';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.3)';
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
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}>
              {features.map((feature, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '32px',
                    borderRadius: '20px',
                    boxShadow: hoveredCard === index 
                      ? '0 20px 50px rgba(0, 0, 0, 0.15)' 
                      : '0 10px 30px rgba(0, 0, 0, 0.08)',
                    border: '1px solid #f0f0f0',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                    transform: hoveredCard === index ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                    opacity: isVisible ? 1 : 0,
                    animation: isVisible ? `fadeInUp 0.6s ease-out ${0.3 + index * 0.1}s both` : 'none'
                  }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '20px'
                  }}>
                    <div style={{
                      fontSize: '2.5rem',
                      width: '60px',
                      height: '60px',
                      backgroundColor:  hoveredCard === index ? '#fac30fff' : '#f5e833ff',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.3s ease',
                      transform: hoveredCard === index ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)'
                    }}>
                      {feature.icon}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '1.3rem',
                        fontWeight: '700',
                        color: hoveredCard === index ? '#fac30fff' : '#000000',
                        marginBottom: '8px',
                        transition: 'color 0.3s ease'
                      }}>
                        {feature.title}
                      </h3>
                      
                      <p style={{
                        fontSize: '1rem',
                        color: 'rgba(0, 0, 0, 0.7)',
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

        {/* Bottom CTA Section */}
        {/* <div style={{
          textAlign: 'center',
          marginTop: '80px',
          opacity: isVisible ? 1 : 0,
          animation: isVisible ? 'fadeInUp 1s ease-out 0.8s both' : 'none'
        }}>
          <div style={{
            backgroundColor: 'rgba(212, 175, 55, 0.05)',
            padding: '40px',
            borderRadius: '20px',
            border: '1px solid rgba(212, 175, 55, 0.2)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <h3 style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              color: '#000000',
              marginBottom: '16px'
            }}>
              Ready to Experience Luxury?
            </h3>
            
            <p style={{
              fontSize: '1.1rem',
              color: 'rgba(0, 0, 0, 0.7)',
              lineHeight: '1.6',
              marginBottom: '24px'
            }}>
              Join thousands of fashion enthusiasts who trust LUXE for their style journey
            </p>
            
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              <a 
                href="/about"
                style={{
                  backgroundColor: 'transparent',
                  color: '#d4af37',
                  border: '2px solid #d4af37',
                  padding: '12px 28px',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#d4af37';
                  e.target.style.color = '#ffffff';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#d4af37';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Learn More About Us
              </a>
              
              <a 
                href="/clothing"
                style={{
                  backgroundColor: '#d4af37',
                  color: '#ffffff',
                  border: '2px solid #d4af37',
                  padding: '12px 28px',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#b8941f';
                  e.target.style.borderColor = '#b8941f';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#d4af37';
                  e.target.style.borderColor = '#d4af37';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Start Shopping
              </a>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default AboutUsTeaser;
