import React from 'react';
import CareCard from './CareCard';

// Import your images here (paths as you provided):
import leatherShoesImg from '../../assets/Footwear/Loafers/L5.webp';
import sneakersImg from '../../assets/Footwear/Sneakers/LS11.webp';
import heelsImg from '../../assets/Footwear/Heels/Heels6.webp';
import bootsImg from '../../assets/Footwear/Boots/B12.webp';

const FootwearContent = () => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '24px'
  }}>
    <CareCard 
      backgroundImage={leatherShoesImg}
      title="Leather Shoes"
      description="Maintain the elegance and longevity of leather footwear"
      instructions={[
        'Clean after each wear with soft brush',
        'Apply leather conditioner monthly',
        'Use shoe trees to maintain shape',
        'Rotate pairs to allow rest between wears'
      ]}
      doList={[
        'Polish weekly for dress shoes',
        'Use cedar shoe trees',
        'Waterproof before first wear'
      ]}
      dontList={[
        'Wear the same pair daily',
        'Dry near direct heat',
        'Use harsh chemicals for cleaning'
      ]}
    />
    
    <CareCard 
      backgroundImage={sneakersImg}
      title="Sneakers"
      description="Keep your athletic and casual shoes looking fresh"
      instructions={[
        'Remove loose dirt with soft brush',
        'Spot clean with mild soap and water',
        'Air dry completely before storing',
        'Replace insoles when worn'
      ]}
      doList={[
        'Use sneaker-specific cleaners',
        'Remove laces before cleaning',
        'Stuff with newspaper while drying'
      ]}
      dontList={[
        'Machine wash unless specifically designed',
        'Use bleach on colored materials',
        'Dry in direct sunlight'
      ]}
    />
    
    <CareCard 
      backgroundImage={heelsImg}
      title="Heels & Pumps"
      description="Preserve the beauty of your formal footwear"
      instructions={[
        'Store with heel protectors or caps',
        'Use appropriate sole protectors',
        'Polish leather regularly',
        'Check heel tips for wear'
      ]}
      doList={[
        'Walk on hard surfaces carefully',
        'Use protective sole guards',
        'Store in original boxes or bags'
      ]}
      dontList={[
        'Walk on rough surfaces unnecessarily',
        'Store stacked without protection',
        'Ignore worn heel tips'
      ]}
    />

    <CareCard 
      backgroundImage={bootsImg}
      title="Boots"
      description="Care for your boots through all seasons"
      instructions={[
        'Clean and condition leather regularly',
        'Use appropriate waterproofing products',
        'Allow to dry completely between wears',
        'Replace worn laces and soles promptly'
      ]}
      doList={[
        'Use boot trees for tall boots',
        'Apply waterproofing seasonally',
        'Clean salt stains immediately'
      ]}
      dontList={[
        'Store while damp',
        'Use excessive heat for drying',
        'Ignore worn outsoles'
      ]}
    />
  </div>
);

export default FootwearContent;
