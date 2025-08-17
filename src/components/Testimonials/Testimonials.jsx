import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import './Testimonials.css';

// ... (جزء استيراد الصور وبيانات المتعاملين يبقى كما هو) ...
import star from '../../assets/img/feedback/star.svg'; 
import avatarHassan from '../../assets/img/feedback/assan-al-bafai.svg'; 
import avatarKhaled from '../../assets/img/feedback/khaled-omar.svg';
import avatarBoumaher from '../../assets/img/feedback/boumaher.svg';
import avatarRashed from '../../assets/img/feedback/rashed-boueid.svg';
import googleMapsLogo from '../../assets/img/feedback/googleMapsLogo.svg'; 

const getTestimonialsData = (t) => [
  { avatar: avatarKhaled, name: t('testimonials.testimonial1.name'), service: t('testimonials.testimonial1.service'), text: t('testimonials.testimonial1.text') },
  { avatar: avatarHassan, name: t('testimonials.testimonial2.name'), service: t('testimonials.testimonial2.service'), text: t('testimonials.testimonial2.text') },
  { avatar: avatarRashed, name: t('testimonials.testimonial3.name'), service: t('testimonials.testimonial3.service'), text: t('testimonials.testimonial3.text') },
  { avatar: avatarBoumaher, name: t('testimonials.testimonial4.name'), service: t('testimonials.testimonial4.service'), text: t('testimonials.testimonial4.text') }
];


const Testimonials = () => {
  const { t } = useTranslation();
  const testimonialsData = getTestimonialsData(t);
  
  return (
    <section className="testimonials-section">
      
      <div className="testimonials-header">
        <h1>{t('testimonials.title')}</h1>
        <p>{t('testimonials.description')}</p>
      </div>

      {/* --- الحاوية الزجاجية الرئيسية تحتوي الآن على الكروت فقط --- */}
      <div className="glass-container">
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              {/* ... محتوى الكارت ... */}
              <div className="card-header">
                <img src={testimonial.avatar} alt={testimonial.name} className="avatar" />
                <div className="card-header-info">
                  <h3>{testimonial.name}</h3>
                  <span>{testimonial.service}</span>
                </div>
              </div>
              <p className="card-body">
                {testimonial.text}
              </p>
              <div className="card-rating">
                {[...Array(5)].map((_, i) => (
                  <img key={i} src={star} alt={t('testimonials.starAlt')} />
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="service-footer">
          <img src={googleMapsLogo} alt={t('testimonials.googleMapsLogoAlt')} className="provider-logo" />
        </div>
      </div>

      {/* --- تم نقل الأزرار إلى هنا (تحت الإطار الزجاجي) --- */}
      <div className="action-buttons">
        <button className="btn-primary">{t('testimonials.aiConsultationButton')}</button>
        <button className="btn-secondary">{t('testimonials.staffConsultationButton')}</button>
      </div>

    </section>
  );
};

export default Testimonials;