// src/pages/employee/Attendance.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import { format } from 'date-fns';

const EmployeeAttendance = () => {
  const [month, setMonth] = useState(format(new Date(), 'yyyy-MM'));

  const attendanceHistory = [
    { date: '2024-01-15', day: 'Monday', checkIn: '09:02 AM', checkOut: '06:30 PM', hours: '9.5', status: 'Present' },
    { date: '2024-01-14', day: 'Sunday', checkIn: '--', checkOut: '--', hours: '0', status: 'Weekend' },
    { date: '2024-01-13', day: 'Saturday', checkIn: '--', checkOut: '--', hours: '0', status: 'Weekend' },
    { date: '2024-01-12', day: 'Friday', checkIn: '09:15 AM', checkOut: '06:45 PM', hours: '9.5', status: 'Present' },
    { date: '2024-01-11', day: 'Thursday', checkIn: '09:05 AM', checkOut: '05:30 PM', hours: '8.5', status: 'Half Day' },
    { date: '2024-01-10', day: 'Wednesday', checkIn: '--', checkOut: '--', hours: '0', status: 'Absent' },
  ];

  const columns = [
    { 
      key: 'date', 
      header: 'Date',
      render: (row) => (
        <div>
          <div>{format(new Date(row.date), 'MMM dd, yyyy')}</div>
          <div className="table-day">{row.day}</div>
        </div>
      )
    },
    { key: 'checkIn', header: 'Check In' },
    { key: 'checkOut', header: 'Check Out' },
    { key: 'hours', header: 'Total Hours', align: 'right' },
    { 
      key: 'status', 
      header: 'Status',
      render: (row) => (
        <span className={`attendance-status status-${row.status.toLowerCase().replace(' ', '-')}`}>
          {row.status}
        </span>
      )
    },
  ];

  const summary = {
    totalDays: 22,
    present: 18,
    absent: 1,
    late: 2,
    early: 1,
    attendanceRate: '95%'
  };

  const todayStatus = {
    isCheckedIn: true,
    checkInTime: '09:02 AM',
    checkOutTime: '--',
    currentHours: '--',
    canCheckOut: true
  };

  return (
    <div className="employee-attendance">
      <div className="page-header">
        <h1>Attendance</h1>
        <p className="page-subtitle">Track your daily attendance and history</p>
      </div>

      <Card title="Today's Attendance" className="today-attendance" variant="gradient">
        <div className="attendance-actions">
          <div className="time-display">
            <div className="time-section">
              <span className="time-label">Check-in Time</span>
              <span className="time-value">{todayStatus.checkInTime}</span>
            </div>
            <div className="time-section">
              <span className="time-label">Check-out Time</span>
              <span className="time-value">{todayStatus.checkOutTime}</span>
            </div>
            <div className="time-section">
              <span className="time-label">Hours Worked</span>
              <span className="time-value">{todayStatus.currentHours}</span>
            </div>
          </div>
          
          <div className="action-buttons">
            {todayStatus.isCheckedIn ? (
              <Button 
                variant="danger" 
                size="large" 
                icon="🚪"
                disabled={!todayStatus.canCheckOut}
              >
                Check Out
              </Button>
            ) : (
              <Button 
                variant="primary" 
                size="large" 
                icon="✅"
              >
                Check In
              </Button>
            )}
            <Button variant="ghost" icon="📝">Request Leave</Button>
          </div>
        </div>
      </Card>

      <div className="attendance-summary">
        <Card className="summary-card" variant="glass">
          <div className="summary-content">
            <h3>{summary.attendanceRate}</h3>
            <p>Attendance Rate</p>
          </div>
        </Card>
        <Card className="summary-card" variant="glass">
          <div className="summary-content">
            <h3>{summary.present}</h3>
            <p>Days Present</p>
          </div>
        </Card>
        <Card className="summary-card" variant="glass">
          <div className="summary-content">
            <h3>{summary.absent}</h3>
            <p>Days Absent</p>
          </div>
        </Card>
        <Card className="summary-card" variant="glass">
          <div className="summary-content">
            <h3>{summary.late}</h3>
            <p>Late Arrivals</p>
          </div>
        </Card>
      </div>

      <Card title="Attendance History" variant="default">
        <div className="attendance-controls">
          <div className="month-selector">
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="month-picker"
            />
            <Button variant="ghost" icon="📥">Export</Button>
          </div>
          <div className="view-options">
            <button className="view-option active">Calendar View</button>
            <button className="view-option">List View</button>
            <button className="view-option">Chart View</button>
          </div>
        </div>

        <Table columns={columns} data={attendanceHistory} striped />

        <div className="table-footer">
          <div className="summary-info">
            <span>Total Working Days: {summary.totalDays}</span>
            <span>Present: {summary.present}</span>
            <span>Absent: {summary.absent}</span>
            <span>Late: {summary.late}</span>
          </div>
        </div>
      </Card>

      <div className="attendance-calendar">
        <Card title="Monthly Calendar" variant="default">
          <div className="calendar-placeholder">
            <p>Calendar view showing attendance patterns</p>
            <Button variant="ghost">View Full Calendar</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeAttendance;