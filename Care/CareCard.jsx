import React from 'react';

const CareCard = ({
  title,
  description,
  instructions,
  backgroundImage,  // new prop for background
  doList,
  dontList,
}) => (
  <div
    style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '24px',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)', // stronger shadow for readability
      border: '1px solid #f0f0f0',
      color: '#ffffff', // white text for contrast on image
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.3s ease',
      cursor: 'default',
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
    onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
  >
    {/* Overlay for readability */}
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 0,
      borderRadius: '16px',
    }} />

    {/* Content over overlay */}
    <div style={{ position: 'relative', zIndex: 1 }}>
      <h3 style={{
        fontSize: '1.75rem',
        fontWeight: '700',
        marginBottom: '12px',
      }}>
        {title}
      </h3>

      <p style={{
        marginBottom: '16px',
        lineHeight: '1.6',
        color: '#ddd',
      }}>
        {description}
      </p>

      {instructions && (
        <>
          <h4 style={{ fontWeight: '600', color: '#f0c14b', marginBottom: '8px' }}>
            Care Instructions
          </h4>
          <ul style={{ marginLeft: '20px', marginBottom: '16px' }}>
            {instructions.map((ins, idx) => (
              <li key={idx} style={{ marginBottom: '6px' }}>{ins}</li>
            ))}
          </ul>
        </>
      )}

      {(doList || dontList) && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: doList && dontList ? '1fr 1fr' : '1fr',
          gap: '16px',
          color: '#eee',
        }}>
          {doList && (
            <div>
              <h4 style={{ color: '#28a745', fontWeight: '600', marginBottom: '6px' }}>✅ Do</h4>
              <ul style={{ marginLeft: '20px', fontSize: '0.9rem' }}>
                {doList.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {dontList && (
            <div>
              <h4 style={{ color: '#dc3545', fontWeight: '600', marginBottom: '6px' }}>❌ Don't</h4>
              <ul style={{ marginLeft: '20px', fontSize: '0.9rem' }}>
                {dontList.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  </div>
);

export default CareCard;
