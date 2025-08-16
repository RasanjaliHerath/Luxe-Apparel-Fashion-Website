import React, { useState, useEffect } from 'react';
import { MdBook } from 'react-icons/md';     
import { FaBuilding, FaBullseye, FaUsers } from 'react-icons/fa';

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640); // breakpoint ~640px (sm)
    };

    handleResize(); // check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const tabs = [
    { id: 'story', label: 'Our Story', icon: <MdBook size={20} /> },
    { id: 'divisions', label: 'Our Divisions', icon: <FaBuilding size={20} /> },
    { id: 'mission', label: 'Mission & Values', icon: <FaBullseye size={20} /> },
    { id: 'team', label: 'Leadership', icon: <FaUsers size={20} /> },
  ];

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isMobile ? 'flex-start' : 'center',
        marginBottom: '4rem',
        borderBottom: '1px solid #e5e7eb',
        gap: isMobile ? '12px' : '0',
        overflowX: isMobile ? 'auto' : 'visible',
        padding: isMobile ? '0 1rem' : '0',
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            padding: isMobile ? '12px 16px' : '16px 32px',
            fontSize: isMobile ? '14px' : '16px',
            fontWeight: '600',
            color: activeTab === tab.id ? '#d4af37' : '#6b7280',
            borderBottom: activeTab === tab.id ? '3px solid #d4af37' : '3px solid transparent',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: isMobile ? 'max-content' : 'auto', // allow buttons to shrink on mobile
          }}
          onMouseOver={(e) => {
            if (activeTab !== tab.id) {
              e.currentTarget.style.color = '#d4af37';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (activeTab !== tab.id) {
              e.currentTarget.style.color = '#6b7280';
              e.currentTarget.style.transform = 'translateY(0)';
            }
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center' }}>
            {tab.icon}
          </span>
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
