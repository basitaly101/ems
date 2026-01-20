// src/pages/admin/TaskManagement.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import Modal from '../shared/Modal';
import InputField from '../shared/InputField';
import { TASK_PRIORITY } from '../../utils/constants';


const TaskManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');

  const tasks = [
    {
      id: 'TASK001',
      title: 'Implement user authentication',
      assignedTo: 'Alex Johnson',
      department: 'Software Development',
      priority: 'high',
      dueDate: '2024-01-20',
      status: 'In Progress',
      progress: 65
    },
    {
      id: 'TASK002',
      title: 'Design marketing campaign',
      assignedTo: 'Sarah Miller',
      department: 'Marketing',
      priority: 'medium',
      dueDate: '2024-01-25',
      status: 'Pending',
      progress: 0
    },
    {
      id: 'TASK003',
      title: 'Client meeting preparation',
      assignedTo: 'David Chen',
      department: 'Sales',
      priority: 'high',
      dueDate: '2024-01-15',
      status: 'Completed',
      progress: 100
    },
    {
      id: 'TASK004',
      title: 'Update employee handbook',
      assignedTo: 'Maria Garcia',
      department: 'HR',
      priority: 'low',
      dueDate: '2024-02-01',
      status: 'In Progress',
      progress: 30
    },
  ];

  const columns = [
    { 
      key: 'id', 
      header: 'Task ID',
      render: (row) => (
        <div className="task-id-cell">
          <div className="task-id">{row.id}</div>
          <div className="task-title">{row.title}</div>
        </div>
      )
    },
    { key: 'assignedTo', header: 'Assigned To' },
    { key: 'department', header: 'Department' },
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
        <div className="due-date-cell">
          <span>{new Date(row.dueDate).toLocaleDateString()}</span>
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
        <div className="status-cell">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${row.progress}%` }}
            ></div>
          </div>
          <span className={`task-status status-${row.status.toLowerCase().replace(' ', '-')}`}>
            {row.status} ({row.progress}%)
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
          <Button size="small" variant="ghost" icon="✏️">Edit</Button>
          <Button size="small" variant="ghost" icon="👁️">View</Button>
        </div>
      )
    },
  ];

  const stats = [
    { label: 'Total Tasks', value: '42', icon: '📝', color: '#3b82f6' },
    { label: 'Completed', value: '18', icon: '✅', color: '#10b981' },
    { label: 'In Progress', value: '16', icon: '⚙️', color: '#f59e0b' },
    { label: 'Pending', value: '8', icon: '⏳', color: '#ef4444' },
  ];

  return (
    <div className="task-management">
      <div className="page-header">
        <div>
          <h1>Task Management</h1>
          <p className="page-subtitle">Assign and track employee tasks</p>
        </div>
        <Button onClick={() => setShowModal(true)} icon="➕" variant="primary">
          Create New Task
        </Button>
      </div>

      <div className="task-stats">
        {stats.map((stat, index) => (
          <Card key={index} className="task-stat-card" variant="glass">
            <div className="task-stat-content">
              <span className="task-stat-icon">{stat.icon}</span>
              <div>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card title="All Tasks" variant="default">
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
          <div className="search-filter">
            <InputField
              placeholder="Search tasks..."
              icon="🔍"
              className="search-input"
            />
            <select className="filter-select">
              <option value="">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <Table columns={columns} data={tasks} striped />

        <div className="table-footer">
          <div className="summary">
            Showing {tasks.length} of 42 tasks
          </div>
        </div>
      </Card>

      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        title="Create New Task"
        size="large"
      >
        <div className="task-form">
          <div className="form-section">
            <h4>Task Details</h4>
            <div className="form-grid">
              <InputField label="Task Title" placeholder="Enter task title" required />
              <InputField label="Task ID" value="TASK-AUTO" disabled />
              <div className="form-group">
                <label>Priority</label>
                <select className="form-select">
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
              <InputField label="Due Date" type="date" required />
            </div>
          </div>

          <div className="form-section">
            <h4>Assignment</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Assign To</label>
                <select className="form-select">
                  <option value="">Select Employee</option>
                  <option value="EMP001">Alex Johnson</option>
                  <option value="EMP002">Sarah Miller</option>
                  <option value="EMP003">David Chen</option>
                  <option value="EMP004">Maria Garcia</option>
                </select>
              </div>
              <div className="form-group">
                <label>Department</label>
                <select className="form-select">
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h4>Task Description</h4>
            <textarea 
              className="task-description"
              placeholder="Enter detailed task description..."
              rows={4}
            ></textarea>
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Task
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TaskManagement;