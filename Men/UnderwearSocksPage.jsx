import { useState } from 'react';
import { UnderwearSocksProducts } from './UnderwearSocksProducts';
import ProductCard from './ProductCard.jsx';
import ProductListItem from './ProductListItem.jsx';

const UnderwearSocksPage = () => {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '48px 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937' }}>
            Underwear & Socks ({UnderwearSocksProducts.length} items)
          </h1>

          {/* View Mode Buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: viewMode === 'grid' ? '2px solid #f59e0b' : '2px solid #e5e7eb',
                background: viewMode === 'grid' ? '#f59e0b' : 'white',
                color: viewMode === 'grid' ? '#000' : '#374151',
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
                border: viewMode === 'list' ? '2px solid #f59e0b' : '2px solid #e5e7eb',
                background: viewMode === 'list' ? '#f59e0b' : 'white',
                color: viewMode === 'list' ? '#000' : '#374151',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              List
            </button>
          </div>
        </div>

        {/* Products Section */}
        {viewMode === 'grid' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {UnderwearSocksProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {UnderwearSocksProducts.map((product, idx) => (
              <ProductListItem key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UnderwearSocksPage;
