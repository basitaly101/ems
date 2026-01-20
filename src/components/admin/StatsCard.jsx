import React from 'react';
import './styles/StatsCard.css';

const StatsCard = ({ title, value, icon, change, trend, color }) => {
  return (
    <div className="stats-card" style={{ '--card-color': color }}>
      <div className="stats-card-header">
        <span className="stats-icon">{icon}</span>
        <span className={`trend-indicator ${trend}`}>
          {change} {trend === 'up' ? '↗' : '↘'}
        </span>
      </div>
      <div className="stats-content">
        <h3 className="stats-value">{value}</h3>
        <p className="stats-title">{title}</p>
      </div>
      <div className="stats-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '75%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;