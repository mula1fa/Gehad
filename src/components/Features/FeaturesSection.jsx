import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';

// استيراد ملفات SVG كمسارات URL
import star from '../../assets/img/features/star.svg';
import star2 from '../../assets/img/features/star2.svg';
import looper from '../../assets/img/features/looper.svg';

// استيراد ملف الأنماط (مرة واحدة يكفي)
import './FeaturesSection.css';

// بيانات العناصر لتسهيل إدارتها
const getFeaturesData = (t) => [
  {
    id: 1,
    title: t('features.feature1.title'),
    description: t('features.feature1.description'),
    SvgComponent: star, // SvgComponent الآن يحتوي على مسار الصورة فقط
    imagePosition: 'left',
  },
  {
    id: 2,
    title: t('features.feature2.title'),
    description: t('features.feature2.description'),
    SvgComponent: star2,
    imagePosition: 'right',
  },
  {
    id: 3,
    title: t('features.feature3.title'),
    description: t('features.feature3.description'),
    SvgComponent: looper,
    imagePosition: 'left',
  },
];

// مكون فرعي لكل عنصر
const FeatureItem = ({ title, description, SvgComponent, imagePosition }) => {
  const itemClassName = `feature-item ${
    imagePosition === 'right' ? 'feature-item-reverse' : ''
  }`;

  return (
    <div className={itemClassName}>
      <div className="feature-item-image">
        {/*
          --- التعديل الرئيسي هنا ---
          بما أن SvgComponent هو مجرد مسار نصي للصورة،
          يجب وضعه داخل وسم <img /> في خاصية src.
        */}
        <img src={SvgComponent} alt={title} />
      </div>
      <div className="feature-item-text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};


// المكون الرئيسي للقسم
const FeaturesSection = () => {
  const { t } = useTranslation();
  const featuresData = getFeaturesData(t);

  return (
    <section className="features-section">
      <div className="container">
        <h2 className="section-title">{t('features.title')}</h2>
        <div className="features-list">
          {featuresData.map((feature) => (
            <FeatureItem
              key={feature.id}
              title={feature.title}
              description={feature.description}
              SvgComponent={feature.SvgComponent}
              imagePosition={feature.imagePosition}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;