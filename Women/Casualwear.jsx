import { useState } from 'react';
import { CasualwearProducts } from './CasualwearProducts';
import ProductCard from './ProductCard';
import ProductListItem from './ProductListItem';

const CasualwearPage = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  return (
    <div style={{ minHeight: '100vh', background: '#0b0b0b', padding: '48px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f9fafb' }}>
            Casualwear ({CasualwearProducts.length} items)
          </h1>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: viewMode === 'grid' ? '2px solid #f59e0b' : '2px solid #374151',
                background: viewMode === 'grid' ? '#f59e0b' : '#1f2937',
                color: viewMode === 'grid' ? '#000' : '#d1d5db',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: viewMode === 'list' ? '2px solid #f59e0b' : '2px solid #374151',
                background: viewMode === 'list' ? '#f59e0b' : '#1f2937',
                color: viewMode === 'list' ? '#000' : '#d1d5db',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              List
            </button>
          </div>
        </div>
        {viewMode === 'grid' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {CasualwearProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {CasualwearProducts.map((product, idx) => (
              <ProductListItem key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CasualwearPage;
