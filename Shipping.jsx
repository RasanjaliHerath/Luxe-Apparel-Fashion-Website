import React, { useState, useEffect, useRef } from 'react';

const Shipping = () => {
  const [activeTab, setActiveTab] = useState('shipping');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const HeroSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      color: '#ffffff',
      padding: '120px 20px 80px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2'
        }}>
          Shipping & Returns
        </h1>
        <p style={{
          fontSize: '1.25rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Fast, secure delivery and hassle-free returns for your luxury fashion experience
        </p>
      </div>
    </div>
  );

  const TabNavigation = () => (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
      borderBottom: '1px solid #e9ecef'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          {[
            { id: 'shipping', label: 'Shipping Info', icon: '🚚' },
            { id: 'returns', label: 'Returns Policy', icon: '↩️' },
            { id: 'international', label: 'International', icon: '🌍' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '16px 32px',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: activeTab === tab.id ? '#d4af37' : '#ffffff',
                color: activeTab === tab.id ? '#ffffff' : '#333333',
                boxShadow: activeTab === tab.id 
                  ? '0 8px 25px rgba(212, 175, 55, 0.3)' 
                  : '0 2px 10px rgba(0, 0, 0, 0.1)',
                transform: activeTab === tab.id ? 'translateY(-2px)' : 'translateY(0)'
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const InfoCard = ({ title, description, details, icon }) => (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '24px',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
      border: '1px solid #f0f0f0',
      transition: 'transform 0.3s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '16px',
        gap: '12px'
      }}>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          color: '#333333',
          margin: 0
        }}>
          {title}
        </h3>
      </div>
      
      <p style={{
        color: '#666666',
        marginBottom: '20px',
        lineHeight: '1.6'
      }}>
        {description}
      </p>
      
      <ul style={{
        color: '#666666',
        lineHeight: '1.8',
        paddingLeft: '20px'
      }}>
        {details.map((detail, index) => (
          <li key={index} style={{ marginBottom: '8px' }}>
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );

  const ShippingContent = () => (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '24px'
    }}>
      <InfoCard 
        icon="⚡"
        title="Express Delivery"
        description="Get your luxury items delivered within 1-2 business days"
        details={[
          'Available in major cities worldwide',
          'Tracking included with all shipments',
          'Signature required for delivery',
          'Free express shipping on orders over $500'
        ]}
      />
      
      <InfoCard 
        icon="🌟"
        title="Standard Delivery"
        description="Reliable delivery within 3-5 business days"
        details={[
          'Free standard shipping on orders over $200',
          'Secure packaging with luxury presentation',
          'Real-time tracking updates',
          'Delivery between 9 AM - 6 PM'
        ]}
      />
      
      <InfoCard 
        icon="🎁"
        title="Gift Services"
        description="Special packaging and delivery options for gifts"
        details={[
          'Luxury gift wrapping available',
          'Personal message cards included',
          'Direct delivery to recipient',
          'Discreet packaging without price tags'
        ]}
      />
      
      <InfoCard 
        icon="🔒"
        title="Secure Packaging"
        description="Your items are protected with premium packaging"
        details={[
          'Eco-friendly luxury packaging',
          'Tamper-evident security seals',
          'Climate-controlled transportation',
          'Insurance coverage up to $10,000'
        ]}
      />
    </div>
  );

  const ReturnsContent = () => (
    <div>
      <div style={{
        backgroundColor: '#f8f9fa',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        border: '2px solid #d4af37'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          marginBottom: '16px',
          color: '#333333'
        }}>
          30-Day Return Policy
        </h3>
        <p style={{
          color: '#666666',
          lineHeight: '1.6',
          fontSize: '1.1rem'
        }}>
          We want you to be completely satisfied with your purchase. Return any item within 30 days 
          of delivery for a full refund or exchange, no questions asked.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        <InfoCard 
          icon="📦"
          title="Easy Returns"
          description="Simple return process with prepaid labels"
          details={[
            'Free return shipping on all orders',
            'Print return label from your account',
            'Drop off at any authorized location',
            'Refund processed within 3-5 business days'
          ]}
        />
        
        <InfoCard 
          icon="🔄"
          title="Exchange Policy"
          description="Exchange for different size or color"
          details={[
            'Free exchanges within 30 days',
            'Priority processing for exchanges',
            'Size guide assistance available',
            'Color/style exchanges subject to availability'
          ]}
        />
        
        <InfoCard 
          icon="💰"
          title="Refund Process"
          description="Quick and transparent refund handling"
          details={[
            'Full refund to original payment method',
            'Partial refunds for damaged items',
            'Store credit option for faster processing',
            'Email notifications at each step'
          ]}
        />
      </div>

      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        marginTop: '32px',
        border: '1px solid #e9ecef'
      }}>
        <h3 style={{
          fontSize: '1.3rem',
          fontWeight: '700',
          marginBottom: '16px',
          color: '#d4af37'
        }}>
          Return Conditions
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          {[
            { condition: 'Unworn & Undamaged', description: 'Items must be in original condition' },
            { condition: 'Original Tags', description: 'All tags and labels must be attached' },
            { condition: 'Original Packaging', description: 'Return in original packaging when possible' },
            { condition: 'Proof of Purchase', description: 'Include receipt or order confirmation' }
          ].map((item, index) => (
            <div key={index} style={{
              padding: '16px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px'
            }}>
              <h4 style={{
                fontSize: '1rem',
                fontWeight: '600',
                marginBottom: '4px',
                color: '#333333'
              }}>
                {item.condition}
              </h4>
              <p style={{
                color: '#666666',
                fontSize: '0.9rem',
                margin: 0
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const InternationalContent = () => (
    <div>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        border: '1px solid #e9ecef'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          marginBottom: '16px',
          color: '#333333'
        }}>
          Global Shipping Available
        </h3>
        <p style={{
          color: '#666666',
          lineHeight: '1.6',
          marginBottom: '24px'
        }}>
          We ship to over 100 countries worldwide with secure, tracked delivery and customs handling.
        </p>
        
        <div style={{
          overflowX: 'auto'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            minWidth: '600px'
          }}>
            <thead>
              <tr style={{
                backgroundColor: '#f8f9fa'
              }}>
                {['Region', 'Delivery Time', 'Shipping Cost', 'Tracking'].map((header, index) => (
                  <th key={index} style={{
                    padding: '16px 12px',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#333333',
                    borderBottom: '2px solid #d4af37'
                  }}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Europe', '3-5 business days', 'Free over $300', 'Full tracking'],
                ['North America', '2-4 business days', 'Free over $400', 'Full tracking'],
                ['Asia Pacific', '5-7 business days', 'Free over $500', 'Full tracking'],
                ['Rest of World', '7-14 business days', '$50 flat rate', 'Full tracking']
              ].map((row, rowIndex) => (
                <tr key={rowIndex} style={{
                  borderBottom: '1px solid #f0f0f0'
                }}
                onMouseEnter={(e) => e.target.closest('tr').style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.target.closest('tr').style.backgroundColor = 'transparent'}
                >
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} style={{
                      padding: '16px 12px',
                      color: '#666666'
                    }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        <InfoCard 
          icon="🏛️"
          title="Customs & Duties"
          description="Transparent handling of international fees"
          details={[
            'Duties and taxes calculated at checkout',
            'No surprise fees upon delivery',
            'Customs documentation included',
            'DDP (Delivered Duty Paid) available'
          ]}
        />
        
        <InfoCard 
          icon="🛡️"
          title="International Protection"
          description="Enhanced security for global shipments"
          details={[
            'Full insurance coverage included',
            'Signature required for delivery',
            'Lost package replacement guarantee',
            '24/7 international support'
          ]}
        />
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'shipping':
        return <ShippingContent />;
      case 'returns':
        return <ReturnsContent />;
      case 'international':
        return <InternationalContent />;
      default:
        return <ShippingContent />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#ffffff'
    }}>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
        `}
      </style>
      
      <HeroSection />
      <TabNavigation />
      
      <div 
        ref={sectionRef}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '60px 20px'
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        {renderContent()}
        
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '16px',
          border: '1px solid #e9ecef',
          marginTop: '40px'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#333333'
          }}>
            Need Assistance?
          </h3>
          <p style={{
            color: '#666666',
            marginBottom: '24px',
            lineHeight: '1.6'
          }}>
            Our customer service team is here to help with any shipping or return questions
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}>
            <button style={{
              backgroundColor: '#d4af37',
              color: '#ffffff',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#b8941f';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#d4af37';
              e.target.style.transform = 'translateY(0)';
            }}
            >
              Live Chat Support
            </button>
            <button style={{
              backgroundColor: 'transparent',
              color: '#d4af37',
              border: '2px solid #d4af37',
              padding: '14px 30px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#d4af37';
              e.target.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#d4af37';
            }}
            >
              Track Your Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
