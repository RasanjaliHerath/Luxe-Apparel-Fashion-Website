import React from 'react';
import { useNavigate } from 'react-router-dom';

const CTASection = () => {
  const navigate = useNavigate();

  const handleExploreCollections = () => {
    navigate('/exploreCollection');
  };

  const handleFindStoreLocations = () => {
    navigate('/contactFormAndMap');
  };

  return (
    <section style={{
      background: 'linear-gradient(135deg, #f9fafb 0%, #fefce8 100%)',
      borderRadius: '24px',
      padding: '4rem',
      textAlign: 'center',
      marginTop: '4rem'
    }}>
      <h3 style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: '1rem'
      }}>
        Experience LUXE Today
      </h3>
      <p style={{
        fontSize: '1.125rem',
        color: '#6b7280',
        marginBottom: '2rem',
        maxWidth: '600px',
        margin: '0 auto 2rem'
      }}>
        Discover our collections across clothing, footwear, and accessories. 
        Visit our stores or explore online to find your perfect luxury pieces.
      </p>
      
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={handleExploreCollections}
          style={{
            padding: '16px 32px',
            background: 'linear-gradient(135deg,rgb(238, 186, 14),rgb(215, 230, 11))',
            color: '#000',
            fontWeight: '600',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontSize: '16px'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 10px 25px rgba(239, 243, 10, 0.77)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = 'none';
          }}>
          Explore Collections
        </button>
        
        <button 
          onClick={handleFindStoreLocations}
          style={{
            padding: '16px 32px',
            background: 'transparent',
            color: '#d4af37',
            fontWeight: '600',
            border: '2px solidrgb(241, 187, 9)',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontSize: '16px'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'rgba(239, 243, 10, 0.77)';
            e.target.style.color = '#000';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'linear-gradient(135deg,rgb(238, 186, 14),rgb(215, 230, 11))';
            e.target.style.color = '#000';
          }}>
          Find Store Locations
        </button>
      </div>
    </section>
  );
};

export default CTASection;
