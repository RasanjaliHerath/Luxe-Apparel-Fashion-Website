import React from 'react';

const TimelineItem = ({ year, title, description, icon }) => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '2rem',
      background: '#ffffff',
      borderRadius: '16px',
      border: '1px solid #e5e7eb',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseOver={(e) => {
      e.target.style.transform = 'translateY(-8px)';
      e.target.style.boxShadow = '0 20px 40px rgba(212, 175, 55, 0.15)';
    }}
    onMouseOut={(e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = 'none';
    }}>
      <div style={{
        fontSize: '2.5rem',
        marginBottom: '1rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {icon}
      </div>
      <div style={{
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#d4af37',
        marginBottom: '0.5rem'
      }}>
        {year}
      </div>
      <h5 style={{
        fontSize: '1.25rem',
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: '0.75rem'
      }}>
        {title}
      </h5>
      <p style={{
        fontSize: '0.875rem',
        color: '#6b7280',
        lineHeight: '1.5'
      }}>
        {description}
      </p>
    </div>
  );
};

export default TimelineItem; 