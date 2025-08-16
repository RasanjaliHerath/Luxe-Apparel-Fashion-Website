import React from 'react';
import CareCard from './CareCard';

// Import your images (adjust the paths as needed)
import leatherBagsImg from '../../assets/Accessories/Handbags/H1.webp';
import jewelryImg from '../../assets/Accessories/Jewelry/J1.webp';
import eyewearImg from '../../assets/Accessories/Sunglasses/S1.webp';
import watchesImg from '../../assets/Accessories/Watches/W2.webp';

const AccessoriesContent = () => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '24px'
  }}>
    <CareCard
     backgroundImage={leatherBagsImg} 
      title="Leather Bags"
      description="Maintain the luxury and durability of leather accessories"
      instructions={[
        'Clean with appropriate leather cleaner monthly',
        'Condition every 3-6 months',
        'Store stuffed with tissue paper',
        'Keep away from direct heat and sunlight'
      ]}
      doList={[
        'Use leather protector spray',
        'Rotate usage to prevent wear',
        'Store in dust bags'
      ]}
      dontList={[
        'Get completely soaked',
        'Use household cleaners',
        'Store in plastic bags'
      ]}
    />

    <CareCard
    backgroundImage={jewelryImg} 
      title="Jewelry"
      description="Preserve the brilliance of your precious accessories"
      instructions={[
        'Clean with appropriate solutions for each metal',
        'Store separately to prevent scratching',
        'Remove before swimming or exercising',
        'Professional cleaning annually'
      ]}
      doList={[
        'Use soft cloths for cleaning',
        'Store in lined jewelry boxes',
        'Check clasps and settings regularly'
      ]}
      dontList={[
        'Expose to harsh chemicals',
        'Store together without separation',
        'Wear while applying lotions or perfumes'
      ]}
    />

    <CareCard
      backgroundImage={eyewearImg}
      title="Eyewear"
      description="Keep your sunglasses and optical frames pristine"
      instructions={[
        'Clean lenses with microfiber cloth daily',
        'Use lens cleaning solution for stubborn spots',
        'Store in protective case when not wearing',
        'Have adjustments done professionally'
      ]}
      doList={[
        'Rinse before wiping to remove debris',
        'Use both hands to remove glasses',
        'Regular screw tightening checks'
      ]}
      dontList={[
        'Clean with clothing or tissues',
        'Leave on hot surfaces',
        'Use household glass cleaners'
      ]}
    />

    <CareCard
     backgroundImage={watchesImg} 
      title="Watches"
      description="Maintain the precision and appearance of timepieces"
      instructions={[
        'Wipe with soft cloth after each wear',
        'Service mechanical watches every 3-5 years',
        'Keep away from strong magnetic fields',
        'Check water resistance annually'
      ]}
      doList={[
        'Wind manual watches regularly',
        'Store in watch boxes or rolls',
        'Professional cleaning for valuable pieces'
      ]}
      dontList={[
        'Expose to extreme temperatures',
        'Adjust date during restricted hours',
        'Use ultrasonic cleaners on vintage pieces'
      ]}
    />
  </div>
);

export default AccessoriesContent;
