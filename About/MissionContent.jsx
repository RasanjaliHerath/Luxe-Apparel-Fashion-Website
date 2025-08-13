import React from 'react';
import InnovationImage from '../../assets/Inovation.webp';
import SustainabilityImage from '../../assets/Sustainability.webp';
import CraftsmanshipImage from '../../assets/Craftsmanship.webp';
import ExcellenceImage from '../../assets/Excelence.webp';

// Value Card Component with background image
const ValueCard = ({ bgImage, title, description }) => (
  <div
    style={{
      background: `
        linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.72)),
        url(${bgImage}) center/cover no-repeat
      `,
      borderRadius: '20px',
      padding: '2.5rem',
      textAlign: 'center',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
      border: '1px solid #f3f4f6',
      transition: 'all 0.4s ease',
      color: '#fff',
      position: 'relative',
      minHeight: '300px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}
    onMouseOver={e => {
      e.currentTarget.style.transform = 'translateY(-8px)';
      e.currentTarget.style.boxShadow = '0 20px 40px rgba(212, 175, 55, 0.12)';
    }}
    onMouseOut={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
    }}
  >
    <h5
      style={{
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#d4af37',
        marginBottom: '1rem',
        zIndex: 2
      }}
    >
      {title}
    </h5>
    <p
      style={{
        fontSize: '1rem',
        color: '#e5e7eb',
        lineHeight: '1.6',
        zIndex: 2
      }}
    >
      {description}
    </p>
  </div>
);

const MissionContent = ({ activeTab }) => {
  const getGridCols = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth > 768) return 'repeat(4, 1fr)';
      if (window.innerWidth > 480) return 'repeat(2, 1fr)';
      return '1fr';
    }
    return '1fr';
  };

  return (
    <div style={{ display: activeTab === 'mission' ? 'block' : 'none' }}>
      {/* Mission Statement */}
      <div
        style={{
          background: 'linear-gradient(135deg,rgb(1, 5, 10) 0%, #374151 100%)',
          borderRadius: '24px',
          padding: '4rem',
          color: '#fff',
          marginBottom: '4rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
            borderRadius: '50%'
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <h3
            style={{
              fontSize: '4rem',
              fontWeight: 'bold',
              marginBottom: '2rem',
              color: '#d4af37',
              textAlign: 'center'
            }}
          >
            Our Mission
          </h3>
          <p
            style={{
              fontSize: '1.25rem',
              lineHeight: '1.8',
              textAlign: 'center',
              color: '#e5e7eb',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            To redefine luxury fashion across clothing, footwear, and accessories by creating
            timeless pieces that celebrate individuality while respecting our planet and the
            artisans who bring our vision to life. Every thread tells a story of innovation,
            every stitch represents our commitment to excellence.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h4
          style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '1rem'
          }}
        >
          Our Core Values
        </h4>
        <p
          style={{
            fontSize: '1.125rem',
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto'
          }}
        >
          The principles that guide every decision across all our fashion divisions
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: getGridCols(),
          gap: '2rem'
        }}
      >
        <ValueCard
          bgImage={InnovationImage}
          title="Innovation"
          description="Pushing boundaries in design and technology across all our product lines"
        />
        <ValueCard
          bgImage={SustainabilityImage}
          title="Sustainability"
          description="Environmental responsibility in every thread, sole, and accessory we create"
        />
        <ValueCard
          bgImage={CraftsmanshipImage}
          title="Craftsmanship"
          description="Honoring traditional techniques while embracing modern innovations"
        />
        <ValueCard
          bgImage={ExcellenceImage}
          title="Excellence"
          description="Uncompromising quality standards in every piece we curate and create"
        />
      </div>
    </div>
  );
};

export default MissionContent;
