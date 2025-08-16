import React from 'react';

const FabricGuide = ({ selectedFabric, setSelectedFabric }) => {
  const fabrics = [
    {
      name: 'Silk',
      care: 'Hand wash in cold water with gentle detergent',
      storage: 'Hang or lay flat, avoid direct sunlight',
      tips: ['Use silk-specific detergent', 'Iron on low heat while damp', 'Store in breathable garment bags']
    },
    {
      name: 'Cashmere',
      care: 'Hand wash in lukewarm water, lay flat to dry',
      storage: 'Fold and store in cedar-lined drawers',
      tips: ['Use cashmere comb for pilling', 'Steam instead of ironing', 'Store with lavender sachets']
    },
    {
      name: 'Wool',
      care: 'Dry clean or hand wash in cool water',
      storage: 'Fold with tissue paper, store in cool place',
      tips: ['Use wool detergent only', 'Block to shape when drying', 'Protect from moths']
    },
    {
      name: 'Cotton',
      care: 'Machine wash in cold water, tumble dry low',
      storage: 'Hang or fold, ensure completely dry',
      tips: ['Pre-treat stains immediately', 'Iron while slightly damp', 'Separate dark and light colors']
    },
    {
      name: 'Linen',
      care: 'Machine wash in cold water, air dry',
      storage: 'Hang or fold loosely',
      tips: ['Embrace natural wrinkles', 'Iron while damp for smoothness', 'Use gentle cycle']
    },
    {
      name: 'Leather',
      care: 'Professional cleaning only',
      storage: 'Hang on padded hangers, cool dry place',
      tips: ['Condition every 6 months', 'Keep away from heat', 'Use leather-specific cleaners']
    }
  ];

  return (
    <div style={{
      backgroundColor: '#f8f9fa',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '32px'
    }}>
      <h3 style={{
        fontSize: '1.5rem',
        fontWeight: '700',
        marginBottom: '24px',
        color: '#333333',
        textAlign: 'center'
      }}>
        Fabric-Specific Care Guide
      </h3>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {fabrics.map((fabric, index) => (
          <button
            key={index}
            onClick={() => setSelectedFabric(selectedFabric === fabric.name ? null : fabric.name)}
            style={{
              padding: '16px',
              border: `2px solid ${selectedFabric === fabric.name ? '#f5bf10ff' : '#e9ecef'}`,
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              backgroundColor: selectedFabric === fabric.name ? '#f5c014ff' : '#ffffff',
              color: selectedFabric === fabric.name ? '#070707ff' : '#333333',
              textAlign: 'left'
            }}
          >
            {fabric.name}
          </button>
        ))}
      </div>

      {selectedFabric && (
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          padding: '24px',
          border: '2px solid #d4af37'
        }}>
          {fabrics.find(f => f.name === selectedFabric) && (
            <div>
              <h4 style={{
                fontSize: '1.2rem',
                fontWeight: '700',
                marginBottom: '16px',
                color: '#ffc609ff'
              }}>
                {selectedFabric} Care Guide
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px'
              }}>
                <div>
                  <h5 style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#333333'
                  }}>
                    Cleaning
                  </h5>
                  <p style={{
                    color: '#666666',
                    lineHeight: '1.5',
                    fontSize: '0.9rem'
                  }}>
                    {fabrics.find(f => f.name === selectedFabric).care}
                  </p>
                </div>
                <div>
                  <h5 style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#333333'
                  }}>
                    Storage
                  </h5>
                  <p style={{
                    color: '#666666',
                    lineHeight: '1.5',
                    fontSize: '0.9rem'
                  }}>
                    {fabrics.find(f => f.name === selectedFabric).storage}
                  </p>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <h5 style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    color: '#333333'
                  }}>
                    Pro Tips
                  </h5>
                  <ul style={{
                    color: '#666666',
                    lineHeight: '1.5',
                    paddingLeft: '20px',
                    fontSize: '0.9rem'
                  }}>
                    {fabrics.find(f => f.name === selectedFabric).tips.map((tip, index) => (
                      <li key={index} style={{ marginBottom: '4px' }}>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FabricGuide;
