// src/pages/admin/Profile.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import InputField from '../shared/InputField';
import { useAuth } from '../../context/AuthContext';

const AdminProfile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567',
    department: user?.department || '',
    joinDate: user?.joinDate || '2022-01-15'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const stats = [
    { label: 'Total Employees', value: '247' },
    { label: 'Active Today', value: '198' },
    { label: 'Departments', value: '6' },
    { label: 'Pending Tasks', value: '42' },
  ];

  return (
    <div className="admin-profile">
      <div className="page-header">
        <h1>Profile Settings</h1>
        <p className="page-subtitle">Manage your account and preferences</p>
      </div>

      <div className="profile-content">
        <div className="profile-left">
          <Card title="Profile Information" variant="default">
            <div className="profile-header">
              <div className="avatar-section">
                <div className="profile-avatar">
                  <img src={user?.avatar} alt={user?.name} />
                </div>
                <div className="avatar-actions">
                  <Button size="small" variant="ghost">Change Photo</Button>
                  <Button size="small" variant="danger">Remove</Button>
                </div>
              </div>
              
              <div className="profile-info">
                <div className="info-item">
                  <span className="info-label">Role</span>
                  <span className="info-value">
                    <span className="role-badge">Administrator</span>
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Admin ID</span>
                  <span className="info-value">{user?.id}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Join Date</span>
                  <span className="info-value">{new Date(user?.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-section">
                <h4>Personal Details</h4>
                <div className="form-grid">
                  <InputField
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    required
                  />
                  <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    required
                  />
                  <InputField
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                  <InputField
                    label="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-section">
                <h4>Security</h4>
                <div className="form-grid">
                  <InputField
                    label="Current Password"
                    type="password"
                    placeholder="Enter current password"
                    disabled={!isEditing}
                  />
                  <InputField
                    label="New Password"
                    type="password"
                    placeholder="Enter new password"
                    disabled={!isEditing}
                  />
                  <InputField
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm new password"
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-actions">
                {isEditing ? (
                  <>
                    <Button variant="ghost" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setIsEditing(true)} variant="primary">
                    Edit Profile
                  </Button>
                )}
              </div>
            </form>
          </Card>
        </div>

        <div className="profile-right">
          <Card title="Admin Statistics" variant="glass">
            <div className="admin-stats">
              {stats.map((stat, index) => (
                <div key={index} className="admin-stat-item">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Recent Activity" variant="default">
            <div className="activity-feed">
              <div className="activity-item">
                <div className="activity-icon">👤</div>
                <div className="activity-content">
                  <p>Added new employee - John Doe</p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">💰</div>
                <div className="activity-content">
                  <p>Processed monthly salary</p>
                  <span className="activity-time">1 day ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">✅</div>
                <div className="activity-content">
                  <p>Approved leave request</p>
                  <span className="activity-time">2 days ago</span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Quick Links" variant="gradient">
            <div className="quick-links">
              <button className="quick-link">
                <span className="link-icon">⚙️</span>
                <span>System Settings</span>
              </button>
              <button className="quick-link">
                <span className="link-icon">📊</span>
                <span>Analytics</span>
              </button>
              <button className="quick-link">
                <span className="link-icon">🔒</span>
                <span>Security</span>
              </button>
              <button className="quick-link">
                <span className="link-icon">📝</span>
                <span>Logs</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;