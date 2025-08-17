import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header/Header'; // استيراد الهيدر
import Hero from './components/Hero/Hero';     // استيراد الهيرو
import FeaturesSection from './components/Features/FeaturesSection';
import ServicesSection from './components/ServicesSection/ServicesSection';
import SmartCalculator from './components/SmartCalculator/SmartCalculator';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';


function App() {
  return (
    <LanguageProvider>
      {/* تعريف فلتر الزجاج ليكون متاحاً لكل المكونات */}
      <svg className="glass-effect-filter">
        <filter id="glass-distortion">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </svg>
      
      <Header />
      <Hero />
      <FeaturesSection />
      <ServicesSection />
      <SmartCalculator />
      <Testimonials /> 
      <Footer />
    </LanguageProvider>
  );
}

export default App;