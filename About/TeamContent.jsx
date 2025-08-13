import React from 'react';
import TeamMember from './TeamMember';
import SophiaImage from '../../assets/Sophia.webp';
import MarcusImage from '../../assets/m.webp';
import ThamaraImage from '../../assets/t.webp';
import IsabellaImage from '../../assets/Isabella.webp';
import ManishaImage from '../../assets/Manisha.webp';
import DilaniImage from '../../assets/Dilani.webp';  



const TeamContent = ({ activeTab }) => {
  return (
    <div style={{ display: activeTab === 'team' ? 'block' : 'none' }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '4rem'
      }}>
        <h3 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '1rem'
        }}>
          Leadership Team
        </h3>
        <p style={{
          fontSize: '1.125rem',
          color: '#6b7280',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          Visionary leaders driving innovation across clothing, footwear, and accessories
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth > 768 ? 'repeat(3, 1fr)' : '1fr',
        gap: '3rem'
      }}>
        {/* International Team Members */}
        <TeamMember 
          name="Sophia Laurent"
          position="Chief Executive Officer"
          division="Overall Strategy"
          image= {SophiaImage}
          bio="With 20+ years in luxury fashion, Sophia leads our vision of sustainable luxury across all divisions."
        />
        <TeamMember 
          name="Marcus Chen"
          position="Creative Director"
          division="Clothing & Design"
          image={MarcusImage}
          bio="Marcus brings innovative design thinking to our clothing collections, blending tradition with contemporary aesthetics."
        />
        <TeamMember 
          name="Isabella Rodriguez"
          position="Head of Operations"
          division="Footwear & Accessories"
          image={IsabellaImage}
          bio="Isabella oversees our footwear and accessories divisions, ensuring quality and craftsmanship excellence."
        />

        {/* Sri Lankan Team Members */}
        <TeamMember 
          name="Manisha Perera"
          position="Regional Director – South Asia"
          division="Sourcing & Market Expansion"
          image={ManishaImage}
          bio="Manisha leads strategic sourcing initiatives and drives market expansion in South Asia, emphasizing ethical partnerships and regional authenticity."
        />
        <TeamMember 
          name="Thamara Jayasinghe"
          position="Head of Sustainable Production"
          division="Manufacturing & Quality Control"
          image={ThamaraImage}
          bio="Thamara ensures our production processes meet global sustainability standards while maintaining impeccable quality."
        />
        <TeamMember 
          name="Dilani Fernando"
          position="Marketing & PR Manager – Sri Lanka"
          division="Brand Awareness & Local Engagement"
          image={DilaniImage}
          bio="Dilani leads local brand campaigns and public relations efforts, connecting global luxury with Sri Lankan heritage."
        />
      </div>
    </div>
  );
};

export default TeamContent;
