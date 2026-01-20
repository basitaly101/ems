import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './styles/MobileNav.css';

const MobileNav = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/employee', icon: '🏠', label: 'Dashboard' },
    { path: '/employee/attendance', icon: '📅', label: 'Attendance' },
    { path: '/employee/tasks', icon: '✅', label: 'Tasks' },
    { path: '/employee/salary', icon: '💰', label: 'Salary' },
    { path: '/employee/profile', icon: '⚙️', label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <>
      <div className={`mobile-nav-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <nav className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <div className="mobile-user-info">
            <img src={user?.avatar} alt={user?.name} className="mobile-avatar" />
            <div>
              <h4>{user?.name}</h4>
              <p>{user?.department}</p>
            </div>
          </div>
          <button className="close-nav" onClick={onClose}>×</button>
        </div>
        
        <div className="mobile-nav-items">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `mobile-nav-item ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
            >
              <span className="mobile-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
        
        <div className="mobile-nav-footer">
          <button className="mobile-logout-btn" onClick={handleLogout}>
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default MobileNav;