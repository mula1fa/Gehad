import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import './ServicesSection.css';

// تأكد من أن هذه المسارات صحيحة في مشروعك
import searchIcon from '../../assets/img/ServicesSection/search-Icon.svg'; 
import serviceImage from '../../assets/img/ServicesSection/Service-image.png'; 


const ServicesSection = () => {
    const { t } = useTranslation();
    
    return (
        <section className="services-section">
            <div className="services-header">
                <h1>{t('services.title')}</h1>
                <p>{t('services.subtitle')}</p>
            </div>

            <div className="search-bar">
                <img src={searchIcon} alt={t('services.searchIconAlt')} className="search-icon-svg" />
                <input type="text" placeholder={t('services.searchPlaceholder')} />
            </div>

            <div className="services-glass-container">
                <div className="services-slider">
                    {/* تم إضافة المزيد من الصور لتوضيح التمرير */}
                    <div className="service-item">
                        <img src={serviceImage} alt={t('services.serviceImageAlt1')} />
                    </div>
                    <div className="service-item">
                        <img src={serviceImage} alt={t('services.serviceImageAlt2')} />
                    </div>
                    <div className="service-item">
                        <img src={serviceImage} alt={t('services.serviceImageAlt1')} />
                    </div>
                    <div className="service-item">
                        <img src={serviceImage} alt={t('services.serviceImageAlt2')} />
                    </div>
                </div>
                
                <div className="slider-pagination">
                    <div className="pagination-dot active"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                    <div className="pagination-dot"></div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
