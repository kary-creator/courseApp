import React, { useState } from 'react';
import styles from './Features.module.css';

const Features = () => {
  // Features data array - exactly as shown in design
  const featuresData = [
    {
      id: 1,
      title: 'START COURSE',
      description: 'Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore fugiat nulla pariatur. Excepteur',
      icon: '🏫', // Replace with actual icon
      featured: false,
      iconBg: '#00BFA5',
      cardBg: '#F0F2F5'
    },
    {
      id: 2,
      title: 'EXPERT TEACHERS',
      description: 'Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore fugiat nulla pariatur. Excepteur',
      icon: '👨‍🏫', // Replace with actual icon
      featured: true,
      iconBg: '#FFFFFF',
      cardBg: '#00BFA5'
    },
    {
      id: 3,
      title: 'STRATEGI LOCATION',
      description: 'Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore fugiat nulla pariatur. Excepteur',
      icon: '🏢', // Replace with actual icon
      featured: false,
      iconBg: '#00BFA5',
      cardBg: '#F0F2F5'
    }
  ];

  // State for tracking hover
  const [hoveredCard, setHoveredCard] = useState(null);

  // Event handlers
  const handleCardClick = (feature) => {
    console.log(`Card clicked: ${feature.title}`);
    // Add navigation or modal logic here
  };

  const handleMouseEnter = (id) => {
    setHoveredCard(id);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.cardsWrapper}>
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className={`${styles.featureCard} ${
                feature.featured ? styles.featuredCard : ''
              } ${hoveredCard === feature.id ? styles.cardHovered : ''}`}
              style={{ backgroundColor: feature.cardBg }}
              onClick={() => handleCardClick(feature)}
              onMouseEnter={() => handleMouseEnter(feature.id)}
              onMouseLeave={handleMouseLeave}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleCardClick(feature);
                }
              }}
            >
              {/* Icon Circle */}
              <div
                className={styles.iconCircle}
                style={{ backgroundColor: feature.iconBg }}
              >
                <span className={styles.iconImage}>{feature.icon}</span>
              </div>

              {/* Title */}
              <h3
                className={`${styles.cardTitle} ${
                  feature.featured ? styles.titleFeatured : ''
                }`}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p
                className={`${styles.cardDescription} ${
                  feature.featured ? styles.descriptionFeatured : ''
                }`}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;