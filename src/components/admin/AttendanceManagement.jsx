// src/pages/admin/AttendanceManagement.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import { format } from 'date-fns';

const AttendanceManagement = () => {
  const [date, setDate] = useState(new Date());
  const [filter, setFilter] = useState('all');

  const attendanceData = [
    {
      id: 'EMP001',
      name: 'Alex Johnson',
      department: 'Software Development',
      checkIn: '09:05 AM',
      checkOut: '06:30 PM',
      status: 'Present',
      hours: '9.5',
      avatar: '👨‍💻'
    },
    {
      id: 'EMP002',
      name: 'Sarah Miller',
      department: 'Marketing',
      checkIn: '09:15 AM',
      checkOut: '05:45 PM',
      status: 'Present',
      hours: '8.5',
      avatar: '👩‍💼'
    },
    {
      id: 'EMP003',
      name: 'David Chen',
      department: 'Sales',
      checkIn: '--:--',
      checkOut: '--:--',
      status: 'Absent',
      hours: '0',
      avatar: '👨‍💼'
    },
    {
      id: 'EMP004',
      name: 'Maria Garcia',
      department: 'HR',
      checkIn: '08:55 AM',
      checkOut: '--:--',
      status: 'Late',
      hours: '--',
      avatar: '👩‍⚖️'
    },
  ];

  const columns = [
    {
      key: 'id',
      header: 'Employee',
      width: '250px',
      render: (row) => (
        <div className="employee-attendance-cell">
          <span className="attendance-avatar">{row.avatar}</span>
          <div>
            <div className="attendance-name">{row.name}</div>
            <div className="attendance-dept">{row.department}</div>
          </div>
        </div>
      )
    },
    { key: 'checkIn', header: 'Check In' },
    { key: 'checkOut', header: 'Check Out' },
    { key: 'hours', header: 'Total Hours' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className={`attendance-status status-${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      )
    },
  ];

  const stats = [
    { label: 'Total Present', value: '198', change: '+5%', color: '#10b981' },
    { label: 'Total Absent', value: '12', change: '-2%', color: '#ef4444' },
    { label: 'Late Arrivals', value: '8', change: '+1%', color: '#f59e0b' },
    { label: 'Early Departures', value: '3', change: '-1%', color: '#8b5cf6' },
  ];

  return (
    <div className="attendance-management">
      <div className="page-header">
        <div>
          <h1>Attendance Management</h1>
          <p className="page-subtitle">Track and manage employee attendance records</p>
        </div>
        <div className="header-actions">
          <input
            type="date"
            value={format(date, 'yyyy-MM-dd')}
            onChange={(e) => setDate(new Date(e.target.value))}
            className="date-picker"
          />
          <Button icon="📥">Export Report</Button>
        </div>
      </div>

      <div className="attendance-stats">
        {stats.map((stat, index) => (
          <Card key={index} className="attendance-stat-card" variant="glass">
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
              <span className={`stat-change ${stat.change.startsWith('+') ? 'up' : 'down'}`}>
                {stat.change}
              </span>
            </div>
            <div className="stat-progress">
              <div 
                className="progress-fill" 
                style={{ 
                  width: '75%',
                  backgroundColor: stat.color 
                }}
              ></div>
            </div>
          </Card>
        ))}
      </div>

      <Card title={`Attendance for ${format(date, 'MMMM do, yyyy')}`} variant="default">
        <div className="attendance-controls">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Employees
            </button>
            <button 
              className={`filter-tab ${filter === 'present' ? 'active' : ''}`}
              onClick={() => setFilter('present')}
            >
              Present
            </button>
            <button 
              className={`filter-tab ${filter === 'absent' ? 'active' : ''}`}
              onClick={() => setFilter('absent')}
            >
              Absent
            </button>
            <button 
              className={`filter-tab ${filter === 'late' ? 'active' : ''}`}
              onClick={() => setFilter('late')}
            >
              Late
            </button>
          </div>
          <div className="bulk-actions">
            <Button variant="ghost" icon="✅">Mark Present</Button>
            <Button variant="ghost" icon="❌">Mark Absent</Button>
            <Button variant="ghost" icon="📤">Bulk Update</Button>
          </div>
        </div>

        <Table columns={columns} data={attendanceData} striped />

        <div className="table-footer">
          <div className="summary">
            <span className="summary-item">Total: 247 employees</span>
            <span className="summary-item">Present: 198</span>
            <span className="summary-item">Absent: 12</span>
            <span className="summary-item">Late: 8</span>
          </div>
        </div>
      </Card>

      <div className="attendance-history">
        <Card title="Monthly Overview" variant="default">
          <div className="calendar-view">
            {/* Calendar grid would go here */}
            <div className="calendar-placeholder">
              <p>Calendar view showing attendance patterns</p>
              <Button variant="ghost">View Detailed Calendar</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AttendanceManagement;