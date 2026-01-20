import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './styles/Sidebar.css';

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/admin', icon: '📊', label: 'Dashboard' },
    { path: '/admin/employees', icon: '👥', label: 'Employees' },
    { path: '/admin/attendance', icon: '📅', label: 'Attendance' },
    { path: '/admin/salary', icon: '💰', label: 'Salary' },
    { path: '/admin/tasks', icon: '✅', label: 'Tasks' },
    { path: '/admin/leave', icon: '🏖️', label: 'Leave' },
    { path: '/admin/profile', icon: '⚙️', label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">🏢</div>
          <div className="logo-text">
            <h2>HR Portal</h2>
            <span className="role-badge">Admin</span>
          </div>
        </div>
      </div>

      <div className="sidebar-user">
        <img src={user?.avatar} alt={user?.name} className="user-avatar" />
        <div className="user-info">
          <h4>{user?.name}</h4>
          <p>{user?.department}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            <span className="nav-arrow">→</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          <span className="logout-icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;