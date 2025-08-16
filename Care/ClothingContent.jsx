import React, { useState } from 'react';
import CareCard from './CareCard';
import FabricGuide from './FabricGuide';

import formalWearBg from '../../assets/Clothing/Men/MF4.webp';
import casualWearBg from '../../assets/Clothing/Women/WC17.webp';
import outerwearBg from '../../assets/Clothing/Women/WC21.webp';
import delicateItemsBg from '../../assets/Clothing/Kids/LI.webp';

const ClothingContent = () => {
  const [selectedFabric, setSelectedFabric] = useState(null);

  return (
    <div>
      <FabricGuide selectedFabric={selectedFabric} setSelectedFabric={setSelectedFabric} />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '24px'
      }}>
        <CareCard 
          backgroundImage={formalWearBg}
          title="Formal Wear"
          description="Suits, dresses, and evening wear require special attention"
          instructions={[
            'Dry clean after 3-4 wears or when soiled',
            'Hang on quality wooden hangers',
            'Allow 24 hours rest between wears',
            'Remove items from dry cleaning bags immediately'
          ]}
          doList={[
            'Use padded hangers for jackets',
            'Steam to remove wrinkles',
            'Store in garment bags for long-term'
          ]}
          dontList={[
            'Leave in plastic dry cleaning bags',
            'Hang heavy items on wire hangers',
            'Store in direct sunlight'
          ]}
        />
        
        <CareCard 
          backgroundImage={casualWearBg}
          title="Casual Wear"
          description="T-shirts, jeans, and everyday clothing care"
          instructions={[
            'Wash in cold water to prevent shrinking',
            'Turn inside out before washing',
            'Air dry when possible',
            'Iron on appropriate heat setting'
          ]}
          doList={[
            'Separate colors from whites',
            'Pre-treat stains immediately',
            'Use fabric softener sparingly'
          ]}
          dontList={[
            'Use hot water on cotton blends',
            'Over-dry in machine',
            'Iron directly on prints or logos'
          ]}
        />
        
        <CareCard 
          backgroundImage={outerwearBg}
          title="Outerwear"
          description="Coats, jackets, and weather protection garments"
          instructions={[
            'Professional cleaning 1-2 times per season',
            'Spot clean minor stains immediately',
            'Hang on sturdy hangers to maintain shape',
            'Store clean at end of season'
          ]}
          doList={[
            'Use waterproofing sprays for protection',
            'Check and repair zippers regularly',
            'Store with cedar blocks'
          ]}
          dontList={[
            'Machine wash down-filled items',
            'Store wet or damp',
            'Compress for long periods'
          ]}
        />

        <CareCard 
          backgroundImage={delicateItemsBg}
          title="Delicate Items"
          description="Lingerie, swimwear, and delicate fabrics"
          instructions={[
            'Hand wash in cool water with gentle detergent',
            'Never wring or twist fabric',
            'Lay flat to dry away from direct heat',
            'Store flat or with proper support'
          ]}
          doList={[
            'Use mesh laundry bags if machine washing',
            'Rinse swimwear after each use',
            'Replace elastic items when stretched'
          ]}
          dontList={[
            'Use fabric softener on swimwear',
            'Machine dry delicate items',
            'Store while damp'
          ]}
        />
      </div>
    </div>
  );
};

export default ClothingContent;
