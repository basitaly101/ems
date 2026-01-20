// src/pages/admin/EmployeeManagement.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import InputField from '../shared/InputField';
import { DEPARTMENTS, DESIGNATION } from '../../utils/constants';

const EmployeeManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [employees] = useState([
    { 
      id: 'EMP001', 
      name: 'Alex Johnson', 
      email: 'alex@company.com', 
      department: 'Software Development', 
      position: 'Senior Developer',
      status: 'Active',
      joinDate: '2023-01-15',
      avatar: '👨‍💻'
    },
    { 
      id: 'EMP002', 
      name: 'Sarah Miller', 
      email: 'sarah@company.com', 
      department: 'Marketing', 
      position: 'Marketing Manager',
      status: 'Active',
      joinDate: '2023-03-10',
      avatar: '👩‍💼'
    },
    { 
      id: 'EMP003', 
      name: 'David Chen', 
      email: 'david@company.com', 
      department: 'Sales', 
      position: 'Sales Executive',
      status: 'On Leave',
      joinDate: '2023-05-22',
      avatar: '👨‍💼'
    },
    { 
      id: 'EMP004', 
      name: 'Maria Garcia', 
      email: 'maria@company.com', 
      department: 'Human Resources', 
      position: 'HR Manager',
      status: 'Active',
      joinDate: '2023-02-18',
      avatar: '👩‍⚖️'
    },
  ]);

  const columns = [
    { 
      key: 'id', 
      header: 'Employee',
      width: '250px',
      render: (row) => (
        <div className="employee-info-cell">
          <span className="employee-avatar-lg">{row.avatar}</span>
          <div>
            <div className="employee-name-lg">{row.name}</div>
            <div className="employee-email">{row.email}</div>
          </div>
        </div>
      )
    },
    { key: 'department', header: 'Department' },
    { key: 'position', header: 'Position' },
    { 
      key: 'status', 
      header: 'Status',
      render: (row) => (
        <span className={`status-badge status-${row.status.toLowerCase().replace(' ', '-')}`}>
          {row.status}
        </span>
      )
    },
    { 
      key: 'actions', 
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="table-actions">
          <Button size="small" variant="ghost" icon="✏️">Edit</Button>
          <Button size="small" variant="ghost" icon="👁️">View</Button>
        </div>
      )
    },
  ];

  return (
    <div className="employee-management">
      <div className="page-header">
        <div>
          <h1>Employee Management</h1>
          <p className="page-subtitle">Manage all employee records and details</p>
        </div>
        <Button onClick={() => setShowModal(true)} icon="➕" variant="primary">
          Add New Employee
        </Button>
      </div>

      <Card title="Employee Directory" variant="default">
        <div className="table-controls">
          <div className="search-container">
            <InputField
              placeholder="Search employees..."
              icon="🔍"
              className="search-input"
            />
          </div>
          <div className="filter-group">
            <select className="filter-select">
              <option value="">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept.id} value={dept.name}>{dept.name}</option>
              ))}
            </select>
            <select className="filter-select">
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="On Leave">On Leave</option>
            </select>
            <Button variant="ghost" icon="🔄">Refresh</Button>
          </div>
        </div>
        
        <Table 
          columns={columns} 
          data={employees} 
          striped 
          className="employee-table"
        />
        
        <div className="table-footer">
          <div className="pagination-info">Showing 1-4 of 247 employees</div>
          <div className="pagination-controls">
            <Button size="small" variant="ghost" disabled>← Previous</Button>
            <span className="page-number">Page 1 of 62</span>
            <Button size="small" variant="ghost">Next →</Button>
          </div>
        </div>
      </Card>

      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        title="Add New Employee"
        size="large"
      >
        <div className="employee-form">
          <div className="form-section">
            <h4>Personal Information</h4>
            <div className="form-grid">
              <InputField label="Full Name" placeholder="Enter full name" required />
              <InputField label="Email Address" type="email" placeholder="employee@company.com" required />
              <InputField label="Phone Number" placeholder="+1 (555) 000-0000" />
              <InputField label="Date of Birth" type="date" />
            </div>
          </div>

          <div className="form-section">
            <h4>Employment Details</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Department</label>
                <select className="form-select">
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map(dept => (
                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Position</label>
                <select className="form-select">
                  <option value="">Select Position</option>
                  {DESIGNATION.map(pos => (
                    <option key={pos} value={pos}>{pos}</option>
                  ))}
                </select>
              </div>
              <InputField label="Employee ID" value="EMP-AUTO" disabled />
              <InputField label="Join Date" type="date" />
            </div>
          </div>

          <div className="form-section">
            <h4>Account Settings</h4>
            <div className="form-grid">
              <InputField label="Password" type="password" placeholder="Set initial password" />
              <InputField label="Confirm Password" type="password" placeholder="Confirm password" />
            </div>
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Employee
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EmployeeManagement;