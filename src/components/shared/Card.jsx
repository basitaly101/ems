import React from 'react';
import './styles/Card.css';

const Card = ({ 
  children, 
  title, 
  subtitle, 
  actions,
  className = '',
  padding = 'medium',
  hoverable = false,
  variant = 'default'
}) => {
  return (
    <div className={`card card-${variant} card-padding-${padding} ${hoverable ? 'card-hoverable' : ''} ${className}`}>
      {(title || subtitle || actions) && (
        <div className="card-header">
          <div className="card-header-content">
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};

export default Card;