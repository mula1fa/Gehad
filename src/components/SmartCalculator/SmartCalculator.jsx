import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import './SmartCalculator.css';
import sahaiLogo from '../../assets/img/sahai.svg';

const SmartCalculator = () => {
  const { t } = useTranslation();
  
  return (
    <section className="smart-calculator-section">
      
      <div className="calculator-header">
        <h1 className="main-title">{t('calculator.title')}</h1>
        <p className="subtitle">
          {t('calculator.subtitle')}
        </p>
      </div>

      <div className="calculator-glass-container">
        
        <div className="calculator-content">
          <div className="total-display">
            <p className="total-label">{t('calculator.totalLabel')}</p>
            <h2 className="total-amount">2499</h2>
            <p className="tax-note">{t('calculator.taxNote')}</p>
          </div>

          <div className="control-buttons">
            <button className="input-button">{t('calculator.licenseType')}</button>
            <button className="input-button">{t('calculator.residenceVisas')}</button>
            <button className="input-button">{t('calculator.additionalServices')}</button>
          </div>

          <button className="calculate-button">{t('calculator.calculateButton')}</button>
        </div>
        
        {/* --- الفوتر: تم تعديله هنا --- */}
        <div className="footer">
          <img src={sahaiLogo} alt={t('calculator.sahaiLogoAlt')} className="sahai-logo" />
        </div>
      </div>

    </section>
  );
};

export default SmartCalculator;