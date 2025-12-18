import React from 'react';
import styles from './Button.module.css';

/**
 * Reusable Button Component
 * 
 * @param {string} variant - Button style variant: 'primary', 'secondary', 'outline'
 * @param {string} size - Button size: 'small', 'medium', 'large'
 * @param {function} onClick - Click handler function
 * @param {boolean} disabled - Disabled state
 * @param {string} type - Button type: 'button', 'submit', 'reset'
 * @param {string} children - Button text/content
 * @param {string} className - Additional CSS classes
 */

const Button = ({
  variant = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  type = 'button',
  children,
  className = '',
  ...props
}) => {
  // Build className string
  const buttonClasses = [
    styles.button,
    styles[variant],
    styles[size],
    disabled ? styles.disabled : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  // Event handler with callback
  const handleClick = (event) => {
    if (!disabled && onClick) {
      onClick(event);
    }
  };

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;