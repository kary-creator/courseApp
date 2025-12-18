import React, { useState } from 'react';
import styles from './About.module.css';

const About = () => {
  // Features data as array of objects
  const features = [
    {
      id: 1,
      title: 'QUALITY EDUCATIORS',
      icon: '✓',
      color: '#00BFA5'
    },
    {
      id: 2,
      title: 'PLAY TO LEARN',
      icon: '✓',
      color: '#00BFA5'
    },
    {
      id: 3,
      title: 'SAFETY AND SECURITY',
      icon: '✓',
      color: '#00BFA5'
    },
    {
      id: 4,
      title: 'HOMELIKE ENVIROMEND',
      icon: '✓',
      color: '#00BFA5'
    }
  ];

  // State for button hover
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  // Event handlers
  const handleAdmissionClick = (event) => {
    event.preventDefault();
    console.log('Admission button clicked');
    // Add your navigation or form logic here
  };

  const handleFeatureClick = (featureTitle) => {
    console.log(`Feature clicked: ${featureTitle}`);
  };

  const handleMouseEnter = () => {
    setIsButtonHovered(true);
  };

  const handleMouseLeave = () => {
    setIsButtonHovered(false);
  };

  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          
          {/* Left Side - Images */}
          <div className={styles.imagesSection}>
            {/* Decorative Cloud Top Left */}
            <div className={styles.cloudTop}>☁️</div>
            
            {/* Main Image Container */}
            <div className={styles.imageGrid}>
              {/* Large Image - Girl */}
              <div className={styles.largeImage}>
                <div className={styles.imagePlaceholder}>
                  {/* Replace with actual image */}
                  <img 
                    src="/assets/images/girl-student.jpg" 
                    alt="Happy student with glasses"
                    className={styles.img}
                  />
                </div>
                {/* Happy Student Badge */}
                <div className={styles.badgeTop}>
                  <span className={styles.badgeText}>Happy</span>
                  <span className={styles.badgeText}>Student</span>
                  <span className={styles.badgeEmoji}>😊</span>
                </div>
                {/* Decorative Dot */}
                <div className={styles.dotOrange}></div>
              </div>

              {/* Small Image - Boy */}
              <div className={styles.smallImage}>
                <div className={styles.imagePlaceholder}>
                  {/* Replace with actual image */}
                  <img 
                    src="/assets/images/boy-student.jpg" 
                    alt="Young boy student"
                    className={styles.img}
                  />
                </div>
                {/* Decorative Dot */}
                <div className={styles.dotRed}></div>
              </div>
            </div>

            {/* Decorative Dot Teal */}
            <div className={styles.dotTeal}></div>
          </div>

          {/* Right Side - Content */}
          <div className={styles.contentSection}>
            {/* Section Label */}
            <div className={styles.sectionLabel}>
              <span className={styles.labelIcon}>📋</span>
              <span className={styles.labelText}>ABOUT US</span>
            </div>

            {/* Main Heading */}
            <h2 className={styles.mainHeading}>
              It's Our Passion To Work With <br />
              Children At <span className={styles.highlight}>Kindergarten.</span>
            </h2>

            {/* Description */}
            <p className={styles.description}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
              veniam, quis nostrud.
            </p>

            {/* Features Grid */}
            <div className={styles.featuresGrid}>
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className={styles.featureBadge}
                  onClick={() => handleFeatureClick(feature.title)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleFeatureClick(feature.title);
                    }
                  }}
                >
                  <span 
                    className={styles.featureIcon}
                    style={{ color: feature.color }}
                  >
                    {feature.icon}
                  </span>
                  <span className={styles.featureTitle}>{feature.title}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              className={`${styles.ctaButton} ${isButtonHovered ? styles.buttonHovered : ''}`}
              onClick={handleAdmissionClick}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Admission Open
            </button>

            {/* Decorative Bird on Branch */}
            <div className={styles.birdDecor}>
              <div className={styles.branch}>🌿</div>
              <div className={styles.bird}>🐦</div>
              <div className={styles.flower}>🌸</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;