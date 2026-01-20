import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import MobileNav from './MobileNav';
import ThemeToggle from '../shared/ThemeToggle';
import './styles/EmployeeLayout.css';

const EmployeeLayout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="employee-layout">
      <header className="employee-header">
        <div className="container">
          <div className="header-content">
            <div className="header-brand">
              <div className="logo-employee">
                <span className="logo-icon">👤</span>
                <h1>Employee Portal</h1>
              </div>
            </div>
            
            <div className="header-user">
              <div className="user-info-employee">
                <img src={user?.avatar} alt={user?.name} className="user-avatar" />
                <div className="user-details">
                  <span className="user-name">{user?.name}</span>
                  <span className="user-position">{user?.position}</span>
                </div>
              </div>
              
              <ThemeToggle />
              
              <button 
                className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span className="menu-line"></span>
                <span className="menu-line"></span>
                <span className="menu-line"></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main className="employee-main">
        <div className="container">
          {children}
        </div>
      </main>

      <footer className="employee-footer">
        <div className="container">
          <div className="footer-content">
            <p>© {new Date().getFullYear()} Employee Portal v2.0</p>
            <div className="footer-links">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span>Help Center</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EmployeeLayout;