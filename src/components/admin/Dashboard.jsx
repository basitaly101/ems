import React from 'react';
import Card from '../../components/shared/Card';
import StatsCard from '../../components/admin/StatsCard';
import Table from '../../components/shared/Table';
import Button from '../../components/shared/Button';
import Chart from '../../components/shared/Chart';
import './styles/Dashboard.css';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Employees', value: '247', icon: '👥', change: '+12', trend: 'up', color: '#4361ee' },
    { title: 'Today Present', value: '198', icon: '✅', change: '92%', trend: 'up', color: '#10b981' },
    { title: 'Pending Tasks', value: '42', icon: '📝', change: '-5', trend: 'down', color: '#f59e0b' },
    { title: 'Monthly Salary', value: '$245K', icon: '💰', change: '+8%', trend: 'up', color: '#7209b7' },
  ];

  const recentEmployees = [
    { id: 'EMP001', name: 'Alex Johnson', department: 'Engineering', status: 'Active', avatar: '👨‍💻' },
    { id: 'EMP002', name: 'Sarah Miller', department: 'Marketing', status: 'Active', avatar: '👩‍💼' },
    { id: 'EMP003', name: 'David Chen', department: 'Sales', status: 'On Leave', avatar: '👨‍💼' },
    { id: 'EMP004', name: 'Maria Garcia', department: 'HR', status: 'Active', avatar: '👩‍⚖️' },
  ];

  const departmentData = {
    labels: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'],
    data: [65, 42, 38, 24, 32, 18]
  };

  const attendanceData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [95, 92, 88, 94, 96, 40, 15]
  };

  const columns = [
    { 
      key: 'id', 
      header: 'Employee ID',
      render: (row) => (
        <div className="employee-cell">
          <span className="employee-avatar">{row.avatar}</span>
          <div>
            <div className="employee-id">{row.id}</div>
            <div className="employee-name">{row.name}</div>
          </div>
        </div>
      )
    },
    { key: 'department', header: 'Department' },
    { 
      key: 'status', 
      header: 'Status',
      render: (row) => (
        <span className={`status-badge status-${row.status.toLowerCase().replace(' ', '-')}`}>
          {row.status}
        </span>
      )
    },
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">Welcome back, Admin! 👋</h1>
          <p className="dashboard-subtitle">Here's what's happening with your team today</p>
        </div>
        <Button icon="📊" className="generate-report-btn">
          Generate Report
        </Button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-row">
          <Card title="Department Distribution" className="chart-card">
            <div className="chart-container">
              <Chart 
                type="pie" 
                data={departmentData.data}
                labels={departmentData.labels}
                height={300}
              />
            </div>
          </Card>
          
          <Card title="Weekly Attendance Trend" className="chart-card">
            <div className="chart-container">
              <Chart 
                type="line" 
                data={attendanceData.data}
                labels={attendanceData.labels}
                height={300}
                colors={['#10b981']}
              />
            </div>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#10b981' }}></span>
                <span>Attendance Rate (%)</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="chart-row">
          <Card title="Employee Performance" className="chart-card">
            <div className="chart-container">
              <Chart 
                type="progress" 
                data={[85, 92, 78, 95, 88, 70]}
                labels={['Alex J.', 'Sarah M.', 'David C.', 'Maria G.', 'John D.', 'Lisa W.']}
              />
            </div>
          </Card>
          
          <Card title="Monthly Leave Analysis" className="chart-card">
            <div className="chart-container">
              <Chart 
                type="bar" 
                data={[12, 8, 15, 10, 7, 14, 9]}
                labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']}
                height={250}
                colors={['#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b', '#f59e0b']}
              />
            </div>
            <div className="chart-footer">
              <span className="chart-note">Total Leaves: 75 days</span>
            </div>
          </Card>
        </div>
      </div>

      <div className="dashboard-content">
        <Card title="Recent Employees" className="recent-employees" variant="glass">
          <Table columns={columns} data={recentEmployees} striped />
          <div className="card-footer">
            <Button variant="ghost" fullWidth>View All Employees</Button>
          </div>
        </Card>

        <div className="quick-actions-section">
          <Card title="Quick Actions" variant="gradient">
            <div className="quick-actions-grid">
              <button className="quick-action">
                <span className="action-icon">➕</span>
                <span>Add Employee</span>
              </button>
              <button className="quick-action">
                <span className="action-icon">📅</span>
                <span>Mark Attendance</span>
              </button>
              <button className="quick-action">
                <span className="action-icon">💰</span>
                <span>Process Salary</span>
              </button>
              <button className="quick-action">
                <span className="action-icon">📊</span>
                <span>Generate Report</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;