import React from 'react';
import FeatureCard from './FeatureCard';
import './FeatureSection.css';

const FeaturesSection = ({ features }) => {
  return (
    <div className="features-section">
      {features.map((feature, index) => (
        <FeatureCard
          key={index}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
        />
      ))}
    </div>
  );
};

export default FeaturesSection;

