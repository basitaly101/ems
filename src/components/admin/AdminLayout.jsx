import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import Header from './Header';
import ThemeToggle from '../shared/ThemeToggle';
import './styles/AdminLayout.css';

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user } = useAuth();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="admin-layout">
      <Sidebar isOpen={sidebarOpen} />
      <div className={`admin-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Header onMenuClick={toggleSidebar} user={user} />
        <div className="theme-toggle-container">
          <ThemeToggle />
        </div>
        <main className="admin-main">
          <div className="container">
            {children}
          </div>
        </main>
        <footer className="admin-footer">
          <p>© {new Date().getFullYear()} Employee Management System • v2.0</p>
          <p className="footer-note">Last updated: {new Date().toLocaleDateString()}</p>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;