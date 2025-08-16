import React, { useState, useEffect, useRef } from 'react';

import HeroSection from "../components/SizeGuide/HeroSection";
import CategoryNavigation from "../components/SizeGuide/CategoryNavigation";
import GenderNavigation from "../components/SizeGuide/GenderNavigation";
import SizeChart from "../components/SizeGuide/SizeChart";
import MeasurementGuide from "../components/SizeGuide/MeasurementGuide";
import TipsSection from "../components/SizeGuide/TipsSection";
import StillNeedHelp from "../components/SizeGuide/StillNeedHelp";

const SizeGuide = () => {
  const [activeCategory, setActiveCategory] = useState('clothing');
  const [activeGender, setActiveGender] = useState('women');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const getClothingSizeData = () => {
    const sizeData = {
      women: {
        headers: ['Size', 'UK', 'US', 'EU', 'Bust (cm)', 'Waist (cm)', 'Hips (cm)'],
        rows: [
          ['XS', '6', '2', '32', '78-82', '58-62', '86-90'],
          ['S', '8', '4', '34', '82-86', '62-66', '90-94'],
          ['M', '10', '6', '36', '86-90', '66-70', '94-98'],
          ['L', '12', '8', '38', '90-94', '70-74', '98-102'],
          ['XL', '14', '10', '40', '94-98', '74-78', '102-106'],
          ['XXL', '16', '12', '42', '98-102', '78-82', '106-110'],
        ],
      },
      men: {
        headers: ['Size', 'UK', 'US', 'EU', 'Chest (cm)', 'Waist (cm)', 'Neck (cm)'],
        rows: [
          ['XS', '34', 'XS', '44', '86-91', '71-76', '35-36'],
          ['S', '36', 'S', '46', '91-96', '76-81', '37-38'],
          ['M', '38', 'M', '48', '96-101', '81-86', '39-40'],
          ['L', '40', 'L', '50', '101-106', '86-91', '41-42'],
          ['XL', '42', 'XL', '52', '106-111', '91-96', '43-44'],
          ['XXL', '44', 'XXL', '54', '111-116', '96-101', '45-46'],
        ],
      },
      kids: {
        headers: ['Age', 'Height (cm)', 'Chest (cm)', 'Waist (cm)', 'Size'],
        rows: [
          ['2-3 years', '92-98', '52-54', '50-52', '2-3Y'],
          ['3-4 years', '98-104', '54-56', '52-54', '3-4Y'],
          ['4-5 years', '104-110', '56-58', '54-56', '4-5Y'],
          ['5-6 years', '110-116', '58-60', '56-58', '5-6Y'],
          ['6-7 years', '116-122', '60-62', '58-60', '6-7Y'],
          ['7-8 years', '122-128', '62-64', '60-62', '7-8Y'],
        ],
      },
    };
    return sizeData[activeGender];
  };

  const getFootwearSizeData = () => {
    const sizeData = {
      women: {
        headers: ['UK', 'US', 'EU', 'CM', 'Inches'],
        rows: [
          ['3', '5.5', '36', '22.5', '8.9'],
          ['4', '6.5', '37', '23.5', '9.3'],
          ['5', '7.5', '38', '24.5', '9.6'],
          ['6', '8.5', '39', '25.5', '10.0'],
          ['7', '9.5', '40', '26.5', '10.4'],
          ['8', '10.5', '41', '27.5', '10.8'],
        ],
      },
      men: {
        headers: ['UK', 'US', 'EU', 'CM', 'Inches'],
        rows: [
          ['6', '7', '40', '25.5', '10.0'],
          ['7', '8', '41', '26.5', '10.4'],
          ['8', '9', '42', '27.5', '10.8'],
          ['9', '10', '43', '28.5', '11.2'],
          ['10', '11', '44', '29.5', '11.6'],
          ['11', '12', '45', '30.5', '12.0'],
        ],
      },
      kids: {
        headers: ['UK', 'US', 'EU', 'CM', 'Age Group'],
        rows: [
          ['8', '9', '26', '16.5', '2-3 years'],
          ['9', '10', '27', '17.5', '3-4 years'],
          ['10', '11', '28', '18.5', '4-5 years'],
          ['11', '12', '29', '19.5', '5-6 years'],
          ['12', '13', '30', '20.5', '6-7 years'],
          ['13', '1', '31', '21.5', '7-8 years'],
        ],
      },
    };
    return sizeData[activeGender];
  };

  const getAccessoriesSizeData = () => ({
    headers: ['Item', 'XS', 'S', 'M', 'L', 'XL'],
    rows: [
      ['Rings', '4-5', '6-7', '8-9', '10-11', '12-13'],
      ['Bracelets (cm)', '15-16', '17-18', '19-20', '21-22', '23-24'],
      ['Necklaces (cm)', '35-40', '40-45', '45-50', '50-55', '55-60'],
      ['Belts (cm)', '70-75', '80-85', '90-95', '100-105', '110-115'],
      ['Hats (cm)', '54-55', '56-57', '58-59', '60-61', '62-63'],
    ],
  });

  const renderContent = () => {
    if (activeCategory === 'clothing') {
      return (
        <>
          <SizeChart
            data={getClothingSizeData()}
            title={`${activeGender.charAt(0).toUpperCase() + activeGender.slice(1)}'s Clothing Sizes`}
            description="All measurements are in centimeters. For the best fit, measure yourself and compare with our size chart."
          />
          <MeasurementGuide />
        </>
      );
    }
    if (activeCategory === 'footwear') {
      return (
        <SizeChart
          data={getFootwearSizeData()}
          title={`${activeGender.charAt(0).toUpperCase() + activeGender.slice(1)}'s Footwear Sizes`}
          description="Measure your foot from heel to toe for the most accurate sizing. Consider the width of your foot as well."
        />
      );
    }
    return (
      <SizeChart
        data={getAccessoriesSizeData()}
        title="Accessories Size Guide"
        description="Ring sizes are in US standard. For bracelets and necklaces, measure around the intended wearing area."
      />
    );
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#ffffff',
      }}
    >
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
        `}
      </style>

      <HeroSection />
      <CategoryNavigation activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      {activeCategory === 'clothing' && (
        <GenderNavigation activeGender={activeGender} setActiveGender={setActiveGender} />
      )}

      <div
        ref={sectionRef}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '60px 20px',
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        {renderContent()}
        <TipsSection />
        {/* <StillNeedHelp /> */}
      </div>
    </div>
  );
};

export default SizeGuide;
