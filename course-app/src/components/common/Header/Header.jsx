import React, { useState } from 'react';
import styles from './Header.module.css';

const Header = () => {
  // Navigation items array
  const navItems = [
    { id: 1, label: 'Home', hasDropdown: true, href: '#home' },
    { id: 2, label: 'About Us', hasDropdown: false, href: '#about' },
    { id: 3, label: 'Courses', hasDropdown: true, href: '#courses' },
    { id: 4, label: 'Pages', hasDropdown: true, href: '#pages' },
    { id: 5, label: 'Blog', hasDropdown: true, href: '#blog' },
    { id: 6, label: 'Contact', hasDropdown: false, href: '#contact' }
  ];

  // Social media links array
  const socialLinks = [
    { id: 1, icon: 'facebook', url: '#', label: 'Facebook' },
    { id: 2, icon: 'twitter', url: '#', label: 'Twitter' },
    { id: 3, icon: 'youtube', url: '#', label: 'YouTube' },
    { id: 4, icon: 'instagram', url: '#', label: 'Instagram' }
  ];

  // Languages array
  const languages = ['English', 'Spanish', 'French', 'German'];

  // State management
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Event handlers
  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang);
    setIsLanguageOpen(false);
    console.log(`Language changed to: ${lang}`);
  };

  const handleNavClick = (item) => {
    console.log(`Navigation clicked: ${item.label}`);
  };

  const handleContactClick = () => {
    console.log('Contact button clicked');
  };

  const handleSocialClick = (social) => {
    console.log(`Social media clicked: ${social.label}`);
  };

  const toggleDropdown = (itemId) => {
    setActiveDropdown(activeDropdown === itemId ? null : itemId);
  };

  return (
    <header className={styles.header}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarContainer}>
          {/* Left Side - Working Hours */}
          <div className={styles.topBarLeft}>
            <div className={styles.workingHours}>
              <span className={styles.clockIcon}>🕐</span>
              <span className={styles.topBarText}>Working : Monday - Friday, 9 am - 5 pm</span>
            </div>
          </div>

          {/* Center - Location */}
          <div className={styles.topBarCenter}>
            <span className={styles.locationIcon}>📍</span>
            <span className={styles.topBarText}>Hudson, Wisconsin(WI), 54016</span>
          </div>

          {/* Right Side - Social Media and Language */}
          <div className={styles.topBarRight}>
            {/* Social Media Icons */}
            <div className={styles.socialMedia}>
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  className={styles.socialIcon}
                  aria-label={social.label}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSocialClick(social);
                  }}
                >
                  {social.icon === 'facebook' && '📘'}
                  {social.icon === 'twitter' && '🐦'}
                  {social.icon === 'skype' && '📺'}
                  {social.icon === 'instagram' && '📷'}
                </a>
              ))}
            </div>

            {/* Language Selector */}
            <div className={styles.languageSelector}>
              <button
                className={styles.languageButton}
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                aria-label="Select language"
              >
                <span className={styles.languageIcon}>🌐</span>
                <span className={styles.languageText}>{selectedLanguage}</span>
                <span className={styles.dropdownArrow}>▼</span>
              </button>

              {isLanguageOpen && (
                <div className={styles.languageDropdown}>
                  {languages.map((lang, index) => (
                    <button
                      key={index}
                      className={`${styles.languageOption} ${
                        lang === selectedLanguage ? styles.active : ''
                      }`}
                      onClick={() => handleLanguageChange(lang)}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className={styles.mainHeader}>
        <div className={styles.mainHeaderContainer}>
          {/* Logo */}
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              📚
            </div>
            <span className={styles.logoText}>edunity</span>
          </div>

          {/* Navigation Menu */}
          <nav className={styles.navigation}>
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.id} className={styles.navItem}>
                  <a
                    href={item.href}
                    className={styles.navLink}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                      if (item.hasDropdown) {
                        toggleDropdown(item.id);
                      }
                    }}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <span className={styles.navArrow}>▼</span>
                    )}
                  </a>

                  {/* Dropdown placeholder */}
                  {item.hasDropdown && activeDropdown === item.id && (
                    <div className={styles.dropdown}>
                      <div className={styles.dropdownContent}>
                        <a href="#" className={styles.dropdownItem}>Option 1</a>
                        <a href="#" className={styles.dropdownItem}>Option 2</a>
                        <a href="#" className={styles.dropdownItem}>Option 3</a>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Side - Actions */}
          <div className={styles.headerActions}>
            {/* Search Icon */}
            <button
              className={styles.iconButton}
              aria-label="Search"
              onClick={() => console.log('Search clicked')}
            >
              🔍
            </button>

            {/* User Icon */}
            <button
              className={styles.iconButton}
              aria-label="User account"
              onClick={() => console.log('User account clicked')}
            >
              👤
            </button>

            {/* Contact Button */}
            <button
              className={styles.contactButton}
              onClick={handleContactClick}
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;