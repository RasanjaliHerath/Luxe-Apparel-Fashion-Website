import React from 'react';

const ProfessionalCare = () => (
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
      Professional Care Services
    </h3>
    <p style={{
      color: '#666666',
      marginBottom: '24px',
      lineHeight: '1.6'
    }}>
      For your most precious items, trust our recommended professional care partners
    </p>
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
      e.target.style.backgroundColor = '#fac20cff';
      e.target.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={(e) => {
      e.target.style.backgroundColor = '#be940aff';
      e.target.style.transform = 'translateY(0)';
    }}
    >
      Find Care Services
    </button>
  </div>
);

export default ProfessionalCare;
