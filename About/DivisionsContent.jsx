import React from 'react';
import { motion } from 'framer-motion';
import ClothingImage from '../../assets/Clothing.webp';
import FootwearImage from '../../assets/Footwear.webp';
import AccessoriesImage from '../../assets/Accessories.webp';

// Variants for animation
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const featureListVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const featureItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 }
};

const statVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 }
};

const DivisionCard = ({ icon, title, subtitle, description, features, stats }) => (
  <motion.div
    variants={cardVariants}
    initial="hidden"
    animate="visible"
    whileHover={{ scale: 1.05, boxShadow: '0 30px 60px rgba(212, 175, 55, 0.3)' }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    style={{
      background: '#000',
      borderRadius: '24px',
      padding: '3rem',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid #f3f4f6',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100px',
        height: '100px',
        background: 'radial-gradient(circle, rgba(255, 199, 13, 0.1) 0%, transparent 70%)',
        borderRadius: '50%'
      }}
    />

    <div
      style={{
        marginBottom: '1.5rem',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <img
        src={icon}
        alt={title}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '12px'
        }}
      />
    </div>

    <h4 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '0.5rem', textAlign: 'center' }}>
      {title}
    </h4>

    <p style={{ fontSize: '1rem', color: '#d4af37', fontWeight: '600', marginBottom: '1.5rem', textAlign: 'center' }}>
      {subtitle}
    </p>

    <p style={{ fontSize: '0.875rem', color: 'rgba(228, 222, 203, 0.95)', lineHeight: '1.6', marginBottom: '2rem' }}>
      {description}
    </p>

    <motion.div
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: '2rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        cursor: 'default',
        boxShadow: 'none',
        transition: 'box-shadow 0.3s ease'
      }}
      whileHover={{ boxShadow: '0 0 15px 3px rgba(212, 175, 55, 0.7)' }}
    >
      <h6 style={{ fontSize: '1rem', fontWeight: '600', color: '#d4af37', marginBottom: '1rem', textAlign: 'center' }}>
        Key Features
      </h6>

      <motion.ul style={{ listStyle: 'none', padding: 0, margin: 0 }} variants={featureListVariants} initial="hidden" animate="visible">
        {features.map((feature, index) => (
          <motion.li
            key={index}
            variants={featureItemVariants}
            style={{
              fontSize: '0.9rem',
              color: 'rgba(226, 219, 196, 0.91)',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              cursor: 'default',
              userSelect: 'none'
            }}
          >
            <span style={{ color: '#d4af37', fontSize: '0.8rem' }}>✓</span>
            {feature}
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>

    <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: '1.5rem', borderTop: '1px solid #f3f4f6' }}>
      {Object.entries(stats).map(([key, value]) => (
        <motion.div
          key={key}
          variants={statVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', cursor: 'default' }}
        >
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#d4af37' }}>{value}</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', textTransform: 'capitalize' }}>{key}</div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const DivisionsContent = ({ activeTab }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: activeTab === 'divisions' ? 1 : 0 }}
    transition={{ duration: 0.5 }}
    style={{ display: activeTab === 'divisions' ? 'block' : 'none' }}
  >
    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
      <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
        Our Three Pillars of Excellence
      </h3>
      <p style={{ fontSize: '1.125rem', color: '#6b7280', maxWidth: '800px', margin: '0 auto' }}>
        Each division represents our commitment to luxury, quality, and innovation in distinct fashion categories
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth > 768 ? 'repeat(3, 1fr)' : '1fr',
        gap: '3rem',
        marginBottom: '4rem'
      }}
    >
      <DivisionCard
        icon={ClothingImage}
        title="Clothing Stores"
        subtitle="Premium Fashion Collections"
        description="Our clothing division features curated collections from world-renowned designers and emerging talents. From everyday elegance to red-carpet glamour, we offer pieces that define contemporary luxury."
        features={['Designer Collections', 'Custom Tailoring', 'Seasonal Exclusives', 'Personal Styling']}
        stats={{ stores: '150+', brands: '200+', countries: '35' }}
      />
      <DivisionCard
        icon={FootwearImage}
        title="Luxury Footwear"
        subtitle="Steps Towards Perfection"
        description="Our footwear collection combines traditional craftsmanship with modern innovation. From handcrafted Italian leather shoes to avant-garde designer sneakers, every step is a statement."
        features={['Handcrafted Italian Leather', 'Limited Edition Releases', 'Custom Fit Service', 'Sustainable Materials']}
        stats={{ styles: '500+', artisans: '50+', heritage: '25 years' }}
      />
      <DivisionCard
        icon={AccessoriesImage}
        title="Exclusive Accessories"
        subtitle="Details That Define You"
        description="Our accessories division features carefully selected pieces that complete any ensemble. From fine jewelry and luxury watches to premium handbags and scarves, every detail matters."
        features={['Fine Jewelry Collection', 'Luxury Timepieces', 'Designer Handbags', 'Artisan Crafted Pieces']}
        stats={{ pieces: '1000+', designers: '75+', exclusives: 'Monthly' }}
      />
    </div>
  </motion.div>
);

export default DivisionsContent;
