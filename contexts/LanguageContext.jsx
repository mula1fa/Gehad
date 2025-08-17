import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('ar'); // Default to Arabic
  const [direction, setDirection] = useState('rtl');

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', direction);
  }, [language, direction]);

  const toggleLanguage = () => {
    if (language === 'ar') {
      setLanguage('en');
      setDirection('ltr');
    } else {
      setLanguage('ar');
      setDirection('rtl');
    }
  };

  const value = {
    language,
    direction,
    toggleLanguage,
    isArabic: language === 'ar',
    isEnglish: language === 'en'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;