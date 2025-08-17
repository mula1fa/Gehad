import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import './Footer.css'; // تأكد من استخدام ملف CSS الجديد

// استيراد الأيقونات
import facebookIcon from '../../assets/img/footer/facebook.svg';
import instagramIcon from '../../assets/img/footer/instagram.svg';
import linkedinIcon from '../../assets/img/footer/linkedin.svg';
import telegramIcon from '../../assets/img/footer/telegram.svg';
import whatsappIcon from '../../assets/img/footer/whatsapp.svg';

const Footer = () => {
    const { t } = useTranslation();
    
    return (
        <footer className="footer-figma">
            {/* --- التغيير: تم تبديل أماكن الأعمدة --- */}

            {/* --- العمود الأيمن --- */}
            <div className="footer-right-column">
                <div className="footer-section">
                    <h3>{t('footer.quickLinks')}</h3>
                    <div className="links-container">
                        <ul className="links-list">
                            <li><a href="#">{t('footer.home')}</a></li>
                            <li><a href="#">{t('footer.about')}</a></li>
                            <li><a href="#">{t('footer.services')}</a></li>
                            <li><a href="#">{t('footer.smartCalculator')}</a></li>
                        </ul>
                        <ul className="links-list">
                            <li><a href="#">{t('footer.sahaiServices')}</a></li>
                            <li><a href="#">{t('footer.bookAppointment')}</a></li>
                            <li><a href="#">{t('footer.contactUs')}</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-section privacy-section">
                     <ul className="links-list">
                        <li><a href="#">{t('footer.privacyPolicy')}</a></li>
                        <li><a href="#">{t('footer.allRightsReserved')}</a></li>
                    </ul>
                </div>
            </div>

            {/* --- العمود الأيسر --- */}
            <div className="footer-left-column">
                <div className="footer-section">
                    <h3>{t('footer.contactUs')}</h3>
                    <div className="contact-details-row">
                        <p>9032 327 971+</p>
                        <p>gehad.legalconsultancy@gmail.com</p>
                    </div>
                </div>
                <div className="social-sections-row">
                    <div className="footer-section">
                        <h3>{t('footer.followUs')}</h3>
                        <div className="social-icons">
                            <a href="#" className="icon-item"><img src={facebookIcon} alt={t('footer.facebookAlt')} /></a>
                            <a href="#" className="icon-item"><img src={instagramIcon} alt={t('footer.instagramAlt')} /></a>
                            <a href="#" className="icon-item"><img src={linkedinIcon} alt={t('footer.linkedinAlt')} /></a>
                        </div>
                    </div>
                    <div className="footer-section">
                        <h3>{t('footer.letsTalk')}</h3>
                        <div className="social-icons">
                            <a href="#" className="icon-item"><img src={telegramIcon} alt={t('footer.telegramAlt')} /></a>
                            <a href="#" className="icon-item"><img src={whatsappIcon} alt={t('footer.whatsappAlt')} /></a>
                        </div>
                    </div>
                </div>
                <div className="footer-section location-section">
                    <h3>{t('footer.ourLocation')}</h3>
                    <p>{t('footer.address')}</p>
                </div>
                <div className="footer-bottom-section">
                    <p className="copyright-text">{t('footer.copyright')}</p>
                    <div className="lang-selector">
                        <span>{t('footer.arabic')}</span>
                        <span>{t('footer.english')}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
