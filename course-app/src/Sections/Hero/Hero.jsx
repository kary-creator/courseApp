import React, { useState } from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  // Statistics data as an array of objects
  const statistics = [
    { id: 1, value: '100+', label: 'Students', color: '#00BFA5' },
    { id: 2, value: '5.8k', label: 'Qualified Instructor', color: '#FF9800' },
    { id: 3, value: '20k+', label: 'Courses', color: '#E91E63' }
  ];

  // Button state for hover effects
  const [hoveredBtn, setHoveredBtn] = useState(null);

  // Event handlers
  const handleGetStarted = (event) => {
    event.preventDefault();
    console.log('Get Started clicked');
    // Add your navigation logic here
  };

  const handleLearnMore = (event) => {
    event.preventDefault();
    console.log('Learn More clicked');
    // Add your navigation logic here
  };

  const handleMouseEnter = (buttonName) => {
    setHoveredBtn(buttonName);
  };

  const handleMouseLeave = () => {
    setHoveredBtn(null);
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        {/* Left Content Section */}
        <div className={styles.leftContent}>
          <div className={styles.decorativeBirds}>
            {/* Placeholder for bird illustrations */}
            <span className={styles.bird}>🐦</span>
            <span className={styles.bird}>🐦</span>
            <span className={styles.bird}>🐦</span>
          </div>

          <h1 className={styles.mainHeading}>
            The Best Place<br />
            TO Learn And Play<br />
            For Kids
          </h1>

          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* CTA Buttons */}
          <div className={styles.ctaButtons}>
            <button 
              className={`${styles.btnPrimary} ${hoveredBtn === 'start' ? styles.btnHovered : ''}`}
              onClick={handleGetStarted}
              onMouseEnter={() => handleMouseEnter('start')}
              onMouseLeave={handleMouseLeave}
            >
              Get Started
            </button>
            <button 
              className={`${styles.btnSecondary} ${hoveredBtn === 'learn' ? styles.btnHovered : ''}`}
              onClick={handleLearnMore}
              onMouseEnter={() => handleMouseEnter('learn')}
              onMouseLeave={handleMouseLeave}
            >
              Learn More
            </button>
          </div>

          {/* Statistics Section */}
          <div className={styles.statistics}>
            {statistics.map((stat) => (
              <div 
                key={stat.id} 
                className={styles.statCard}
                style={{ borderLeftColor: stat.color }}
              >
                <h3 className={styles.statValue}>{stat.value}</h3>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content Section - Illustration */}
        <div className={styles.rightContent}>
          <div className={styles.imageContainer}>
            {/* Decorative elements */}
            <span className={styles.decorStar} style={{ top: '20px', right: '100px' }}>⭐</span>
            <span className={styles.decorStar} style={{ top: '50px', right: '20px' }}>✨</span>
            <span className={styles.decorStar} style={{ bottom: '100px', left: '50px' }}>⭐</span>
            
            {/* Main illustration placeholders */}
            <div className={styles.studentIllustration}>
              {/* Boy with books */}
              <div className={styles.boyImage}>
                <span style={{ fontSize: '120px' }}>👦</span>
              </div>
              
              {/* Girl with graduation cap */}
              <div className={styles.girlImage}>
                <span style={{ fontSize: '120px' }}>👩‍🎓</span>
              </div>
            </div>

            {/* Cloud decoration */}
            <div className={styles.cloudDecor}>☁️</div>

            {/* Rating badge */}
            <div className={styles.ratingBadge}>
              <span className={styles.ratingStars}>⭐⭐⭐⭐⭐</span>
              <p className={styles.ratingText}>5.0 Rating</p>
            </div>
          </div>
        </div>
      </div>

{/* backgroundLabel */}
 <div className={styles.backgroundLabel}>
        Background
      </div>
    </section>
  );
};

export default Hero;