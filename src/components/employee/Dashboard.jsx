// src/pages/employee/Dashboard.jsx
import React from 'react';
import Card from '../shared/Card';
import Button from '../shared/Button';
import Chart from '../shared/Chart';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';
import './styles/Dashboard.css';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const currentDate = format(new Date(), 'EEEE, MMMM do, yyyy');

  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    data: [78, 82, 85, 88, 92, 95]
  };

  const taskCompletionData = {
    labels: ['Completed', 'In Progress', 'Pending', 'Overdue'],
    data: [65, 20, 10, 5]
  };

  const attendanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    data: [95, 92, 96, 94]
  };

  const tasks = [
    { id: 1, title: 'Complete project documentation', priority: 'high', due: 'Today', progress: 75 },
    { id: 2, title: 'Team meeting preparation', priority: 'medium', due: 'Tomorrow', progress: 30 },
    { id: 3, title: 'Code review for PR #245', priority: 'low', due: 'Jan 20', progress: 0 },
  ];

  const stats = [
    { label: 'Attendance Rate', value: '95%', color: '#10b981' },
    { label: 'Task Completion', value: '88%', color: '#4361ee' },
    { label: 'Performance Score', value: '4.8/5', color: '#f59e0b' },
    { label: 'Leave Balance', value: '15 days', color: '#7209b7' },
  ];

  return (
    <div className="employee-dashboard">
      <div className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-header">
            <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <div className="welcome-role">{user?.position} • {user?.department}</div>
          </div>
          <p className="welcome-date">{currentDate}</p>
          <div className="welcome-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-value" style={{ color: stat.color }}>{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="welcome-actions">
          <Button variant="primary" size="large" icon="✅" className="attendance-btn">
            Mark Attendance
          </Button>
          <Button variant="ghost" icon="📊" className="report-btn">
            View Report
          </Button>
        </div>
      </div>

      <div className="charts-grid">
        <Card title="Performance Trend" className="performance-chart">
          <div className="chart-wrapper">
            <Chart 
              type="line" 
              data={performanceData.data}
              labels={performanceData.labels}
              height={250}
              colors={['#4361ee']}
            />
          </div>
          <div className="chart-summary">
            <div className="summary-item">
              <span className="summary-label">Current Score</span>
              <span className="summary-value">95%</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Improvement</span>
              <span className="summary-value positive">+17%</span>
            </div>
          </div>
        </Card>

        <Card title="Task Completion" className="tasks-chart">
          <div className="chart-wrapper">
            <Chart 
              type="pie" 
              data={taskCompletionData.data}
              labels={taskCompletionData.labels}
              height={250}
              colors={['#10b981', '#4361ee', '#f59e0b', '#ef4444']}
            />
          </div>
          <div className="tasks-summary">
            <div className="task-summary-item">
              <span className="task-count">15</span>
              <span className="task-label">Total Tasks</span>
            </div>
          </div>
        </Card>

        <Card title="Monthly Attendance" className="attendance-chart">
          <div className="chart-wrapper">
            <Chart 
              type="bar" 
              data={attendanceData.data}
              labels={attendanceData.labels}
              height={250}
              colors={['#10b981', '#10b981', '#10b981', '#10b981']}
            />
          </div>
          <div className="attendance-summary">
            <div className="attendance-stat">
              <span className="stat-label">Monthly Average</span>
              <span className="stat-value">94.3%</span>
            </div>
            <div className="attendance-stat">
              <span className="stat-label">Best Week</span>
              <span className="stat-value">Week 3 (96%)</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="dashboard-content">
        <Card title="Today's Tasks" className="tasks-card">
          <div className="task-list">
            {tasks.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-info">
                  <h4 className="task-title">{task.title}</h4>
                  <div className="task-meta">
                    <span className={`priority-badge priority-${task.priority}`}>
                      {task.priority}
                    </span>
                    <span className="task-due">Due: {task.due}</span>
                  </div>
                </div>
                <div className="task-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <span className="progress-text">{task.progress}%</span>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <Button variant="ghost" fullWidth>View All Tasks</Button>
          </div>
        </Card>

        <Card title="Quick Access" className="quick-access-card">
          <div className="quick-grid">
            <button className="quick-action">
              <span className="action-icon">📅</span>
              <span>Attendance</span>
            </button>
            <button className="quick-action">
              <span className="action-icon">✅</span>
              <span>Tasks</span>
            </button>
            <button className="quick-action">
              <span className="action-icon">💰</span>
              <span>Salary</span>
            </button>
            <button className="quick-action">
              <span className="action-icon">🏖️</span>
              <span>Leave</span>
            </button>
            <button className="quick-action">
              <span className="action-icon">📊</span>
              <span>Reports</span>
            </button>
            <button className="quick-action">
              <span className="action-icon">⚙️</span>
              <span>Settings</span>
            </button>
          </div>
        </Card>

        <Card title="Upcoming Events" className="events-card">
          <div className="event-list">
            <div className="event-item">
              <div className="event-date">
                <span className="event-day">15</span>
                <span className="event-month">JAN</span>
              </div>
              <div className="event-details">
                <h4>Team Building Activity</h4>
                <p>2:00 PM • Conference Room</p>
              </div>
            </div>
            <div className="event-item">
              <div className="event-date">
                <span className="event-day">18</span>
                <span className="event-month">JAN</span>
              </div>
              <div className="event-details">
                <h4>Performance Review</h4>
                <p>10:00 AM • Manager's Office</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeDashboard;