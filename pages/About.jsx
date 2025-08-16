import React, { useState, useEffect, useRef } from 'react';
import CTASection from '../components/About/CTASection';
import TeamMember from '../components/About/TeamMember';
import TeamContent from '../components/About/TeamContent';
import MissionContent from '../components/About/MissionContent';
import DivisionsContent from '../components/About/DivisionsContent';
import TimelineItem from '../components/About/TimelineItem';
import StoryContent from '../components/About/StoryContent';
import TabNavigation from '../components/About/TabNavigation';
import HeroSection from '../components/About/HeroSection';

const About = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState('story');
  const observerRef = useRef(null);

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-section]').forEach(section => {
      observerRef.current?.observe(section);
    });

    return () => observerRef.current?.disconnect();
  }, []);


  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-slideInRight { animation: slideInRight 0.8s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 0.6s ease-out forwards; }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>

      <HeroSection scrollY={scrollY} visibleSections={visibleSections} />
      
      <section style={{ padding: '5rem 0' }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '0 2rem'
        }}>
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
          <StoryContent activeTab={activeTab} />
          <DivisionsContent activeTab={activeTab} />
          <MissionContent activeTab={activeTab} />
          <TeamContent activeTab={activeTab} />
          <CTASection />
        </div>
      </section>
    </div>
  );
};

export default About;
