import React from 'react';
import './styles/LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', color = 'primary' }) => {
  return (
    <div className={`loading-spinner loading-${size} loading-${color}`}>
      <div className="spinner"></div>
    </div>
  );
};

export default LoadingSpinner;