import React, { useState } from 'react';
import { format } from 'date-fns';
import './styles/Header.css';

const Header = ({ onMenuClick, user }) => {
  const [notifications] = useState([
    { id: 1, message: 'New leave request from Sarah', time: '10 min ago' },
    { id: 2, message: 'Task completed by John', time: '1 hour ago' },
    { id: 3, message: 'Salary processed for March', time: '2 hours ago' },
  ]);

  return (
    <header className="admin-header">
      <div className="header-container">
        <div className="header-left">
          <button className="menu-toggle" onClick={onMenuClick}>
            <span>☰</span>
          </button>
          <div className="header-info">
            <h1 className="header-title">Admin Dashboard</h1>
            <p className="header-date">{format(new Date(), 'EEEE, MMMM do, yyyy')}</p>
          </div>
        </div>

        <div className="header-right">
          <div className="header-actions">
            <button className="notification-btn">
              <span className="notification-icon">🔔</span>
              <span className="notification-badge">3</span>
            </button>
            
            <div className="user-menu">
              <div className="user-display">
                <img src={user?.avatar} alt={user?.name} className="user-avatar-sm" />
                <div className="user-details">
                  <span className="user-name">{user?.name}</span>
                  <span className="user-role">Administrator</span>
                </div>
                <span className="dropdown-arrow">▼</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;