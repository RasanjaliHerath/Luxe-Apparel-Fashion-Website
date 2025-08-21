import { useState } from 'react';
import { BabyGirlApparel } from './BabyGirlApparel.jsx';
import ProductCard from './ProductCard';
import ProductListItem from './ProductListItem';

const BabyGirlProducts = BabyGirlApparel;

const BabyGirlPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  return (
    <div style={{ minHeight: '100vh', background: '#090a0aff', padding: '48px 0' }}> {/* dark background */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f3f4f6' }}> {/* light text */}
            Baby Girl ({BabyGirlProducts.length} items)
          </h1>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={() => setViewMode('grid')} 
              style={{ 
                padding: '8px 16px', 
                borderRadius: '8px', 
                border: viewMode === 'grid' ? '2px solid #f59e0b' : '2px solid #4b5563', 
                background: viewMode === 'grid' ? '#f59e0b' : '#1f2937', 
                color: viewMode === 'grid' ? '#000' : '#f3f4f6', 
                fontWeight: 600, 
                cursor: 'pointer' 
              }}
            >
              Grid
            </button>
            <button 
              onClick={() => setViewMode('list')} 
              style={{ 
                padding: '8px 16px', 
                borderRadius: '8px', 
                border: viewMode === 'list' ? '2px solid #f59e0b' : '2px solid #4b5563', 
                background: viewMode === 'list' ? '#f59e0b' : '#1f2937', 
                color: viewMode === 'list' ? '#000' : '#f3f4f6', 
                fontWeight: 600, 
                cursor: 'pointer' 
              }}
            >
              List
            </button>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {BabyGirlProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {BabyGirlProducts.map((product, idx) => (
              <ProductListItem key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BabyGirlPage;
