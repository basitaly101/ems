// src/pages/admin/LeaveManagement.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import { LEAVE_TYPES } from '../../utils/constants';

const LeaveManagement = () => {
  const [filter, setFilter] = useState('pending');

  const leaveRequests = [
    {
      id: 'LEAVE001',
      employee: 'Alex Johnson',
      type: 'Annual Leave',
      from: '2024-01-20',
      to: '2024-01-25',
      days: 5,
      reason: 'Family vacation',
      status: 'Pending',
      appliedOn: '2024-01-10'
    },
    {
      id: 'LEAVE002',
      employee: 'Sarah Miller',
      type: 'Sick Leave',
      from: '2024-01-15',
      to: '2024-01-16',
      days: 2,
      reason: 'Medical appointment',
      status: 'Approved',
      appliedOn: '2024-01-14'
    },
    {
      id: 'LEAVE003',
      employee: 'David Chen',
      type: 'Casual Leave',
      from: '2024-01-18',
      to: '2024-01-18',
      days: 1,
      reason: 'Personal work',
      status: 'Rejected',
      appliedOn: '2024-01-17'
    },
    {
      id: 'LEAVE004',
      employee: 'Maria Garcia',
      type: 'Maternity Leave',
      from: '2024-02-01',
      to: '2024-05-01',
      days: 90,
      reason: 'Maternity',
      status: 'Pending',
      appliedOn: '2024-01-12'
    },
  ];

  const columns = [
    { key: 'id', header: 'Leave ID' },
    { key: 'employee', header: 'Employee' },
    { 
      key: 'type', 
      header: 'Leave Type',
      render: (row) => (
        <span className="leave-type" style={{ color: LEAVE_TYPES.find(t => t.name === row.type)?.color || '#000' }}>
          {row.type}
        </span>
      )
    },
    { 
      key: 'from', 
      header: 'Period',
      render: (row) => (
        <div>
          <div>{new Date(row.from).toLocaleDateString()}</div>
          <div className="date-to">to {new Date(row.to).toLocaleDateString()}</div>
        </div>
      )
    },
    { key: 'days', header: 'Days' },
    { key: 'reason', header: 'Reason' },
    { 
      key: 'status', 
      header: 'Status',
      render: (row) => (
        <span className={`leave-status status-${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      )
    },
    { 
      key: 'actions', 
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="leave-actions">
          {row.status === 'Pending' && (
            <>
              <Button size="small" variant="primary" icon="✅">Approve</Button>
              <Button size="small" variant="danger" icon="❌">Reject</Button>
            </>
          )}
          <Button size="small" variant="ghost" icon="👁️">View</Button>
        </div>
      )
    },
  ];

  const stats = [
    { type: 'Annual Leave', used: 45, total: 60, color: '#10b981' },
    { type: 'Sick Leave', used: 12, total: 30, color: '#ef4444' },
    { type: 'Casual Leave', used: 8, total: 15, color: '#3b82f6' },
    { type: 'Maternity', used: 90, total: 180, color: '#8b5cf6' },
  ];

  return (
    <div className="leave-management">
      <div className="page-header">
        <div>
          <h1>Leave Management</h1>
          <p className="page-subtitle">Manage employee leave requests and balances</p>
        </div>
        <div className="header-actions">
          <Button icon="📊">Leave Report</Button>
          <Button icon="⚙️">Policy Settings</Button>
        </div>
      </div>

      <div className="leave-stats">
        {stats.map((stat, index) => (
          <Card key={index} className="leave-stat-card" variant="glass">
            <div className="leave-stat-content">
              <div className="leave-stat-header">
                <h4>{stat.type}</h4>
                <span className="leave-count">
                  {stat.used}/{stat.total} days
                </span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${(stat.used / stat.total) * 100}%`,
                    backgroundColor: stat.color
                  }}
                ></div>
              </div>
              <div className="leave-stat-footer">
                <span>Used: {stat.used} days</span>
                <span>Remaining: {stat.total - stat.used} days</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card title="Leave Requests" variant="default">
        <div className="leave-controls">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Requests
            </button>
            <button 
              className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={`filter-tab ${filter === 'approved' ? 'active' : ''}`}
              onClick={() => setFilter('approved')}
            >
              Approved
            </button>
            <button 
              className={`filter-tab ${filter === 'rejected' ? 'active' : ''}`}
              onClick={() => setFilter('rejected')}
            >
              Rejected
            </button>
          </div>
          <div className="search-filter">
            <input 
              type="text" 
              placeholder="Search employees..."
              className="search-input"
            />
            <select className="filter-select">
              <option value="">All Leave Types</option>
              {LEAVE_TYPES.map(type => (
                <option key={type.id} value={type.name}>{type.name}</option>
              ))}
            </select>
          </div>
        </div>

        <Table columns={columns} data={leaveRequests} striped />

        <div className="table-footer">
          <div className="summary">
            <span>Pending: 2 requests</span>
            <span>Approved: 1 request</span>
            <span>Rejected: 1 request</span>
          </div>
        </div>
      </Card>

      <div className="leave-calendar">
        <Card title="Leave Calendar" variant="default">
          <div className="calendar-placeholder">
            <p>Calendar view showing employee leaves</p>
            <Button variant="ghost">View Full Calendar</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LeaveManagement;