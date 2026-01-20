// src/pages/employee/Profile.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import InputField from '../shared/InputField';
import { useAuth } from '../../context/AuthContext';


const EmployeeProfile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, New York, NY',
    emergencyContact: '+1 (555) 987-6543',
    bloodGroup: 'O+'
  });

  const stats = [
    { label: 'Attendance Rate', value: '95%' },
    { label: 'Tasks Completed', value: '88%' },
    { label: 'Leave Balance', value: '15 days' },
    { label: 'Years of Service', value: '2' },
  ];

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

  return (
    <div className="employee-profile">
      <div className="page-header">
        <h1>My Profile</h1>
        <p className="page-subtitle">Manage your personal information and settings</p>
      </div>

      <div className="profile-content">
        <div className="profile-left">
          <Card title="Personal Information" variant="default">
            <div className="profile-header">
              <div className="avatar-section">
                <div className="profile-avatar">
                  <img src={user?.avatar} alt={user?.name} />
                  <div className="avatar-status online"></div>
                </div>
                <div className="avatar-info">
                  <h3>{user?.name}</h3>
                  <p>{user?.position} • {user?.department}</p>
                  <div className="employee-id">ID: {user?.id}</div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-section">
                <h4>Basic Details</h4>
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
                    label="Blood Group"
                    name="bloodGroup"
                    value={formData.bloodGroup}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-section">
                <h4>Contact Information</h4>
                <div className="form-grid">
                  <InputField
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                  <InputField
                    label="Emergency Contact"
                    name="emergencyContact"
                    value={formData.emergencyContact}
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
          <Card title="Employee Stats" variant="glass">
            <div className="employee-stats">
              {stats.map((stat, index) => (
                <div key={index} className="employee-stat">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Employment Details" variant="default">
            <div className="employment-info">
              <div className="info-row">
                <span className="info-label">Employee ID</span>
                <span className="info-value">{user?.id}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Department</span>
                <span className="info-value">{user?.department}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Position</span>
                <span className="info-value">{user?.position}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Join Date</span>
                <span className="info-value">{new Date(user?.joinDate).toLocaleDateString()}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Employment Type</span>
                <span className="info-value">Full Time</span>
              </div>
              <div className="info-row">
                <span className="info-label">Manager</span>
                <span className="info-value">John Smith</span>
              </div>
            </div>
          </Card>

          <Card title="Quick Actions" variant="gradient">
            <div className="quick-actions">
              <button className="quick-action">
                <span className="action-icon">📝</span>
                <span>Leave Request</span>
              </button>
              <button className="quick-action">
                <span className="action-icon">💳</span>
                <span>Update Payment</span>
              </button>
              <button className="quick-action">
                <span className="action-icon">📄</span>
                <span>Documents</span>
              </button>
              <button className="quick-action">
                <span className="action-icon">⚙️</span>
                <span>Settings</span>
              </button>
            </div>
          </Card>

          <Card title="Documents" variant="default">
            <div className="documents-list">
              <div className="document-item">
                <span className="doc-icon">📄</span>
                <div className="doc-details">
                  <p>Employment Contract</p>
                  <span className="doc-size">2.4 MB</span>
                </div>
                <Button size="small" variant="ghost">Download</Button>
              </div>
              <div className="document-item">
                <span className="doc-icon">📄</span>
                <div className="doc-details">
                  <p>Tax Forms</p>
                  <span className="doc-size">1.8 MB</span>
                </div>
                <Button size="small" variant="ghost">Download</Button>
              </div>
              <div className="document-item">
                <span className="doc-icon">📄</span>
                <div className="doc-details">
                  <p>Performance Review</p>
                  <span className="doc-size">3.2 MB</span>
                </div>
                <Button size="small" variant="ghost">Download</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;