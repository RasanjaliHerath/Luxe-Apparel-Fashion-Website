import React, { useState } from 'react';

const TeamMember = ({ name, position, division, image, bio }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isImgHovered, setIsImgHovered] = useState(false);

  return (
    <div
      style={{
        background: '#000',
        borderRadius: '24px',
        padding: '2rem',
        textAlign: 'center',
        boxShadow: isHovered
          ? '0 25px 50px rgba(212, 175, 55, 0.15)'
          : '0 10px 30px rgba(0, 0, 0, 0.1)',
        border: '1px solid #f3f4f6',
        transition: 'all 0.5s ease',
        cursor: 'pointer',
        transform: isHovered ? 'translateY(-12px)' : 'translateY(0)',
        position: 'relative', // Needed for absolute positioning of popup image
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          overflow: 'hidden',
          margin: '0 auto 1.5rem',
          border: '4px solid #d4af37',
          transition: 'transform 0.3s ease',
          position: 'relative', // Relative for popup inside
          display: 'inline-block',
        }}
        onMouseEnter={() => setIsImgHovered(true)}
        onMouseLeave={() => setIsImgHovered(false)}
      >
        <img
          src={image}
          alt={name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.3s ease',
            transform: isHovered ? 'scale(1.1)' : 'scale(1)',
            display: 'block',
          }}
        />

        {/* Full actual size image popup when hovering the image */}
        {isImgHovered && (
          <img
            src={image}
            alt={`${name} full size`}
            style={{
              position: 'absolute',
              top: '130%', // beneath the small image
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'auto',
              maxWidth: '400px', // control max size
              maxHeight: '400px',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              zIndex: 1000,
              background: '#000',
              pointerEvents: 'none', // so popup doesn't interfere with hover events
            }}
          />
        )}
      </div>

      <h5
        style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#FFF', marginBottom: '0.5rem' }}
      >
        {name}
      </h5>
      <p style={{ fontSize: '1rem', color: '#d4af37', fontWeight: '600', marginBottom: '0.25rem' }}>
        {position}
      </p>
      <p style={{ fontSize: '0.875rem', color: 'rgba(247, 221, 135, 0.91)', marginBottom: '1rem' }}>
        {division}
      </p>
      <p style={{ fontSize: '0.875rem', color: 'rgba(226, 219, 196, 0.91)', lineHeight: '1.5' }}>
        {bio}
      </p>
    </div>
  );
};

export default TeamMember;
