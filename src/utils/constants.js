// src/utils/constants.js
export const STATUS_COLORS = {
  active: '#10b981',
  pending: '#f59e0b',
  completed: '#3b82f6',
  rejected: '#ef4444',
  on_leave: '#8b5cf6',
  absent: '#6b7280'
};

export const DEPARTMENTS = [
  { id: 'dept_01', name: 'Software Development', color: '#3b82f6' },
  { id: 'dept_02', name: 'Marketing', color: '#8b5cf6' },
  { id: 'dept_03', name: 'Sales', color: '#10b981' },
  { id: 'dept_04', name: 'Human Resources', color: '#f59e0b' },
  { id: 'dept_05', name: 'Finance', color: '#ef4444' },
  { id: 'dept_06', name: 'Operations', color: '#6b7280' }
];

export const DESIGNATION = [
  'Software Engineer',
  'Senior Developer',
  'Team Lead',
  'Project Manager',
  'HR Manager',
  'Sales Executive',
  'Marketing Specialist',
  'Financial Analyst',
  'Operations Manager'
];

export const LEAVE_TYPES = [
  { id: 'sick', name: 'Sick Leave', icon: '🏥', color: '#ef4444' },
  { id: 'casual', name: 'Casual Leave', icon: '😊', color: '#3b82f6' },
  { id: 'annual', name: 'Annual Leave', icon: '✈️', color: '#10b981' },
  { id: 'maternity', name: 'Maternity', icon: '👶', color: '#8b5cf6' },
  { id: 'paternity', name: 'Paternity', icon: '👨', color: '#f59e0b' }
];

export const TASK_PRIORITY = {
  high: { label: 'High', color: '#ef4444', bg: '#fee2e2' },
  medium: { label: 'Medium', color: '#f59e0b', bg: '#fef3c7' },
  low: { label: 'Low', color: '#10b981', bg: '#d1fae5' }
};