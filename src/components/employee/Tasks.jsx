// src/pages/employee/Tasks.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import { TASK_PRIORITY } from '../../utils/constants';

const EmployeeTasks = () => {
  const [filter, setFilter] = useState('all');

  const tasks = [
    {
      id: 'TASK001',
      title: 'Implement user authentication',
      project: 'Website Redesign',
      priority: 'high',
      dueDate: '2024-01-20',
      status: 'In Progress',
      progress: 65
    },
    {
      id: 'TASK002',
      title: 'Design marketing campaign',
      project: 'Q1 Marketing',
      priority: 'medium',
      dueDate: '2024-01-25',
      status: 'Pending',
      progress: 0
    },
    {
      id: 'TASK003',
      title: 'Client meeting preparation',
      project: 'Sales Outreach',
      priority: 'high',
      dueDate: '2024-01-15',
      status: 'Completed',
      progress: 100
    },
    {
      id: 'TASK004',
      title: 'Update documentation',
      project: 'Internal Tools',
      priority: 'low',
      dueDate: '2024-02-01',
      status: 'In Progress',
      progress: 30
    },
  ];

  const columns = [
    { 
      key: 'id', 
      header: 'Task',
      width: '300px',
      render: (row) => (
        <div className="task-cell">
          <div className="task-id">{row.id}</div>
          <h4 className="task-title">{row.title}</h4>
          <div className="task-project">{row.project}</div>
        </div>
      )
    },
    { 
      key: 'priority', 
      header: 'Priority',
      render: (row) => (
        <span 
          className="priority-badge"
          style={{ 
            backgroundColor: TASK_PRIORITY[row.priority].bg,
            color: TASK_PRIORITY[row.priority].color
          }}
        >
          {TASK_PRIORITY[row.priority].label}
        </span>
      )
    },
    { 
      key: 'dueDate', 
      header: 'Due Date',
      render: (row) => (
        <div className="due-date">
          {new Date(row.dueDate).toLocaleDateString()}
          {new Date(row.dueDate) < new Date() && row.status !== 'Completed' && (
            <span className="overdue">Overdue</span>
          )}
        </div>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (row) => (
        <div className="task-status-cell">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${row.progress}%` }}
            ></div>
          </div>
          <span className={`status-label status-${row.status.toLowerCase().replace(' ', '-')}`}>
            {row.status}
          </span>
        </div>
      )
    },
    { 
      key: 'actions', 
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="task-actions">
          <Button size="small" variant="ghost" icon="👁️">View</Button>
          {row.status !== 'Completed' && (
            <Button size="small" variant="primary" icon="✅">Mark Done</Button>
          )}
        </div>
      )
    },
  ];

  const stats = [
    { label: 'Total Tasks', value: '12', color: '#3b82f6' },
    { label: 'Completed', value: '5', color: '#10b981' },
    { label: 'In Progress', value: '4', color: '#f59e0b' },
    { label: 'Pending', value: '3', color: '#ef4444' },
  ];

  return (
    <div className="employee-tasks">
      <div className="page-header">
        <div>
          <h1>My Tasks</h1>
          <p className="page-subtitle">Manage and track your assigned tasks</p>
        </div>
        <Button icon="➕" variant="primary">New Task</Button>
      </div>

      <div className="task-stats">
        {stats.map((stat, index) => (
          <Card key={index} className="task-stat-card" variant="glass">
            <div className="task-stat-content">
              <div className="stat-circle" style={{ backgroundColor: stat.color }}>
                {stat.value}
              </div>
              <p>{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card title="Task List" variant="default">
        <div className="task-controls">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Tasks
            </button>
            <button 
              className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={`filter-tab ${filter === 'progress' ? 'active' : ''}`}
              onClick={() => setFilter('progress')}
            >
              In Progress
            </button>
            <button 
              className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
            <button 
              className={`filter-tab ${filter === 'overdue' ? 'active' : ''}`}
              onClick={() => setFilter('overdue')}
            >
              Overdue
            </button>
          </div>
          <div className="search-sort">
            <input 
              type="text" 
              placeholder="Search tasks..."
              className="search-input"
            />
            <select className="filter-select">
              <option value="">Sort by: Due Date</option>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
              <option value="project">Project</option>
            </select>
          </div>
        </div>

        <Table columns={columns} data={tasks} striped />

        <div className="table-footer">
          <div className="summary">
            Showing {tasks.length} of 12 tasks
          </div>
        </div>
      </Card>

      <div className="task-details">
        <Card title="Task Details" variant="default">
          <div className="details-placeholder">
            <p>Select a task to view detailed information</p>
            <Button variant="ghost">View All Details</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeTasks;