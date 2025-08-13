import React from 'react';
import { MdBook } from 'react-icons/md';        // Material Design icon
import { FaBuilding, FaBullseye, FaUsers } from 'react-icons/fa'; // FontAwesome icons

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'story', label: 'Our Story', icon: <MdBook size={20} /> },
    { id: 'divisions', label: 'Our Divisions', icon: <FaBuilding size={20} /> },
    { id: 'mission', label: 'Mission & Values', icon: <FaBullseye size={20} /> },
    { id: 'team', label: 'Leadership', icon: <FaUsers size={20} /> },
  ];

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '4rem',
      borderBottom: '1px solid #e5e7eb'
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            padding: '16px 32px',
            fontSize: '16px',
            fontWeight: '600',
            color: activeTab === tab.id ? '#d4af37' : '#6b7280',
            borderBottom: activeTab === tab.id ? '3px solid #d4af37' : '3px solid transparent',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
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
