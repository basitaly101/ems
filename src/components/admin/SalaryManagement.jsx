// src/pages/admin/SalaryManagement.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import InputField from '../shared/InputField';
import { format } from 'date-fns';

const SalaryManagement = () => {
  const [month, setMonth] = useState(format(new Date(), 'yyyy-MM'));

  const salaryData = [
    {
      id: 'EMP001',
      name: 'Alex Johnson',
      department: 'Software Development',
      basicSalary: '$5,000',
      allowances: '$1,200',
      deductions: '$500',
      netSalary: '$5,700',
      status: 'Paid',
      paidDate: '2024-01-05'
    },
    {
      id: 'EMP002',
      name: 'Sarah Miller',
      department: 'Marketing',
      basicSalary: '$4,500',
      allowances: '$1,000',
      deductions: '$450',
      netSalary: '$5,050',
      status: 'Paid',
      paidDate: '2024-01-05'
    },
    {
      id: 'EMP003',
      name: 'David Chen',
      department: 'Sales',
      basicSalary: '$4,000',
      allowances: '$800',
      deductions: '$300',
      netSalary: '$4,500',
      status: 'Pending',
      paidDate: '--'
    },
    {
      id: 'EMP004',
      name: 'Maria Garcia',
      department: 'HR',
      basicSalary: '$4,800',
      allowances: '$1,100',
      deductions: '$480',
      netSalary: '$5,420',
      status: 'Paid',
      paidDate: '2024-01-05'
    },
  ];

  const columns = [
    { key: 'id', header: 'Employee ID' },
    { key: 'name', header: 'Name' },
    { key: 'department', header: 'Department' },
    { key: 'basicSalary', header: 'Basic Salary', align: 'right' },
    { key: 'allowances', header: 'Allowances', align: 'right' },
    { key: 'deductions', header: 'Deductions', align: 'right' },
    { key: 'netSalary', header: 'Net Salary', align: 'right' },
    { 
      key: 'status', 
      header: 'Status',
      render: (row) => (
        <span className={`salary-status status-${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      )
    },
    { 
      key: 'actions', 
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="salary-actions">
          <Button size="small" variant="ghost" icon="👁️">View</Button>
          {row.status === 'Pending' && (
            <Button size="small" variant="primary" icon="💰">Pay</Button>
          )}
        </div>
      )
    },
  ];

  const summary = {
    totalSalary: '$245,820',
    paid: '$198,450',
    pending: '$47,370',
    employees: '247',
    paidEmployees: '198'
  };

  return (
    <div className="salary-management">
      <div className="page-header">
        <div>
          <h1>Salary Management</h1>
          <p className="page-subtitle">Process and manage employee salaries</p>
        </div>
        <div className="header-actions">
          <InputField
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="month-picker"
          />
          <Button icon="💰" variant="primary">Process All</Button>
          <Button icon="📥">Export Payroll</Button>
        </div>
      </div>

      <div className="salary-summary">
        <Card className="summary-card total" variant="gradient">
          <div className="summary-content">
            <span className="summary-icon">💰</span>
            <div>
              <h3>{summary.totalSalary}</h3>
              <p>Total Monthly Salary</p>
            </div>
          </div>
        </Card>
        
        <Card className="summary-card paid">
          <div className="summary-content">
            <span className="summary-icon">✅</span>
            <div>
              <h3>{summary.paid}</h3>
              <p>Paid ({summary.paidEmployees} employees)</p>
            </div>
          </div>
        </Card>
        
        <Card className="summary-card pending">
          <div className="summary-content">
            <span className="summary-icon">⏳</span>
            <div>
              <h3>{summary.pending}</h3>
              <p>Pending Salary</p>
            </div>
          </div>
        </Card>
      </div>

      <Card title={`Salary Sheet - ${format(new Date(month + '-01'), 'MMMM yyyy')}`} variant="default">
        <div className="salary-controls">
          <div className="filter-options">
            <select className="filter-select">
              <option value="">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
            </select>
            <select className="filter-select">
              <option value="">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div className="bulk-pay">
            <Button variant="ghost" icon="✅">Mark All Paid</Button>
            <Button variant="primary" icon="📤">Bulk Payment</Button>
          </div>
        </div>

        <Table columns={columns} data={salaryData} striped />

        <div className="table-footer">
          <div className="pagination-info">
            Showing {salaryData.length} of {summary.employees} employees
          </div>
          <div className="pagination-controls">
            <Button size="small" variant="ghost" disabled>← Previous</Button>
            <span className="page-number">Page 1 of 62</span>
            <Button size="small" variant="ghost">Next →</Button>
          </div>
        </div>
      </Card>

      <div className="salary-details">
        <Card title="Salary Breakdown" variant="default">
          <div className="breakdown-grid">
            <div className="breakdown-item">
              <span className="breakdown-label">Basic Salary</span>
              <span className="breakdown-value">$198,000</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Allowances</span>
              <span className="breakdown-value">$42,500</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Bonuses</span>
              <span className="breakdown-value">$18,320</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Deductions</span>
              <span className="breakdown-value">$13,000</span>
            </div>
            <div className="breakdown-item total">
              <span className="breakdown-label">Net Payable</span>
              <span className="breakdown-value">$245,820</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SalaryManagement;