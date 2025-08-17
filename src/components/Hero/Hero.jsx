import React from 'react';
import './Hero.css'; // استيراد الأنماط الخاصة بالهيرو
import { useTranslation } from '../../hooks/useTranslation';

const Hero = () => {
    const { t } = useTranslation();
    
    return (
        <main>
            <section className="hero-section">
                <h1>{t('hero.title')}</h1>
                <p className="subtitle">{t('hero.subtitle')}</p>

                <div className="cta-buttons">
                    <a href="#" className="btn btn-primary">{t('hero.bookAppointment')}</a>
                    <a href="#" className="btn btn-secondary">{t('hero.contactUs')}</a>
                </div>
                
                <section className="intro-section">
                    <p>
                        {t('hero.description')}
                        <br />
                        {t('hero.descriptionContinued')}
                    </p>
                </section>
            </section>

            
            {/* تأثير الضباب الأسود */}
            <div className="fog-transition"></div>
        </main>
    );
};

export default Hero;
