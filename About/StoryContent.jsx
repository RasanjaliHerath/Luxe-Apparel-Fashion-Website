import React from 'react';
import TimelineItem from './TimelineItem';
import StoryImage from '../../assets/Story.webp';
import { Building2, Zap, Globe, Sparkles } from 'lucide-react';

const StoryContent = ({ activeTab }) => {
  return (
    <div style={{ display: activeTab === 'story' ? 'block' : 'none' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr',
        gap: '4rem',
        alignItems: 'center',
        marginBottom: '4rem'
      }}>
        <div>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '2rem'
          }}>
            A Legacy of Excellence
          </h3>
          <p style={{
            fontSize: '1.125rem',
            color: '#4b5563',
            lineHeight: '1.8',
            marginBottom: '2rem'
          }}>
            Founded in 1998, LUXE began as a vision to redefine luxury fashion across multiple 
            categories. What started as a single boutique has evolved into a global empire 
            spanning three distinct yet interconnected divisions: Premium Clothing Stores, 
            Luxury Footwear Collections, and Exclusive Accessories Lines.
          </p>
          <p style={{
            fontSize: '1.125rem',
            color: '#4b5563',
            lineHeight: '1.8'
          }}>
            Our commitment to craftsmanship, sustainability, and innovation has made us a 
            trusted name among discerning customers who appreciate the finer things in life.
          </p>
        </div>
        
        <div style={{
          position: 'relative',
          height: '580px',
          borderRadius: '20px',
          overflow: 'hidden'
        }}>
          <img
            src= { StoryImage }
            alt="LUXE Heritage"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.3), rgba(0, 0, 0, 0.2))'
          }} />
        </div>
      </div>

      {/* Timeline */}
      <div style={{
        background: 'linear-gradient(135deg,rgba(8, 8, 8, 1) 0%, #080808ff 100%, #0e0d0dff 100% )',
        borderRadius: '24px',
        padding: '4rem',
        marginBottom: '4rem'
      }}>
        <h4 style={{
          fontSize: '2rem',
          fontWeight: 'bold',
          textAlign: 'center',
          color: '#ccb809ff',
          marginBottom: '3rem'
        }}>
          Our Journey Through Time
        </h4>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: window.innerWidth > 768 ? 'repeat(4, 1fr)' : '1fr',
          gap: '2rem'
        }}>
          <TimelineItem 
            year="1998"
            title="Foundation"
            description="First luxury boutique opens in New York"
            icon={<Building2 size={32} />}
          />
          <TimelineItem 
            year="2005"
            title="Expansion"
            description="Launched footwear and accessories divisions"
            icon={<Zap size={32} />}
          />
          <TimelineItem 
            year="2015"
            title="Global Reach"
            description="Expanded to 25 countries worldwide"
            icon={<Globe size={32} />}
          />
          <TimelineItem 
            year="2024"
            title="Innovation"
            description="Leading sustainable luxury fashion"
            icon={<Sparkles size={32} />}
          />
        </div>
      </div>
    </div>
  );
};

export default StoryContent; 