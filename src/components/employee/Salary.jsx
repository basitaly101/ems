// src/pages/employee/Salary.jsx
import React, { useState } from 'react';
import Card from '../shared/Card';
import Table from '../shared/Table';
import Button from '../shared/Button';
import { format } from 'date-fns';


const EmployeeSalary = () => {
  const [month, setMonth] = useState(format(new Date(), 'yyyy-MM'));

  const salaryHistory = [
    {
      month: 'December 2023',
      basicSalary: '$5,000',
      allowances: '$1,200',
      deductions: '$500',
      netSalary: '$5,700',
      status: 'Paid',
      paidDate: '2023-12-05'
    },
    {
      month: 'November 2023',
      basicSalary: '$5,000',
      allowances: '$1,200',
      deductions: '$500',
      netSalary: '$5,700',
      status: 'Paid',
      paidDate: '2023-11-05'
    },
    {
      month: 'October 2023',
      basicSalary: '$5,000',
      allowances: '$1,200',
      deductions: '$480',
      netSalary: '$5,720',
      status: 'Paid',
      paidDate: '2023-10-05'
    },
    {
      month: 'September 2023',
      basicSalary: '$5,000',
      allowances: '$1,100',
      deductions: '$500',
      netSalary: '$5,600',
      status: 'Paid',
      paidDate: '2023-09-05'
    },
  ];

  const columns = [
    { key: 'month', header: 'Month' },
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
      key: 'paidDate', 
      header: 'Paid Date',
      render: (row) => new Date(row.paidDate).toLocaleDateString()
    },
  ];

  const currentSalary = {
    basic: '$5,000',
    allowances: '$1,200',
    deductions: '$500',
    net: '$5,700',
    tax: '$300',
    insurance: '$200'
  };

  return (
    <div className="employee-salary">
      <div className="page-header">
        <h1>Salary Information</h1>
        <p className="page-subtitle">View your salary details and history</p>
      </div>

      <Card title="Current Salary Breakdown" className="salary-breakdown" variant="gradient">
        <div className="breakdown-grid">
          <div className="breakdown-item">
            <span className="breakdown-label">Basic Salary</span>
            <span className="breakdown-value">{currentSalary.basic}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">Allowances</span>
            <span className="breakdown-value">{currentSalary.allowances}</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">Deductions</span>
            <span className="breakdown-value">-{currentSalary.deductions}</span>
          </div>
          <div className="breakdown-item tax">
            <span className="breakdown-label">Tax</span>
            <span className="breakdown-value">-{currentSalary.tax}</span>
          </div>
          <div className="breakdown-item insurance">
            <span className="breakdown-label">Insurance</span>
            <span className="breakdown-value">-{currentSalary.insurance}</span>
          </div>
          <div className="breakdown-item total">
            <span className="breakdown-label">Net Salary</span>
            <span className="breakdown-value">{currentSalary.net}</span>
          </div>
        </div>
        <div className="breakdown-actions">
          <Button variant="outline" icon="📥">Download Payslip</Button>
          <Button variant="primary" icon="💰">Request Advance</Button>
        </div>
      </Card>

      <Card title="Salary History" variant="default">
        <div className="salary-controls">
          <div className="month-selector">
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="month-picker"
            />
            <Button variant="ghost" icon="📥">Export History</Button>
          </div>
          <div className="view-options">
            <button className="view-option active">Table View</button>
            <button className="view-option">Chart View</button>
            <button className="view-option">Summary</button>
          </div>
        </div>

        <Table columns={columns} data={salaryHistory} striped />

        <div className="table-footer">
          <div className="summary-info">
            <span>Total Earned (Last 6 months): $34,200</span>
            <span>Average Monthly: $5,700</span>
          </div>
        </div>
      </Card>

      <div className="salary-extra">
        <Card title="Payment Methods" variant="default">
          <div className="payment-methods">
            <div className="payment-method active">
              <div className="method-icon">🏦</div>
              <div className="method-details">
                <h4>Bank Transfer</h4>
                <p>**** **** **** 1234</p>
              </div>
              <Button size="small" variant="ghost">Edit</Button>
            </div>
            <div className="payment-method">
              <div className="method-icon">💳</div>
              <div className="method-details">
                <h4>PayPal</h4>
                <p>Not configured</p>
              </div>
              <Button size="small" variant="outline">Setup</Button>
            </div>
          </div>
        </Card>

        <Card title="Tax Information" variant="default">
          <div className="tax-info">
            <div className="tax-item">
              <span className="tax-label">Tax Year</span>
              <span className="tax-value">2023-2024</span>
            </div>
            <div className="tax-item">
              <span className="tax-label">Tax Code</span>
              <span className="tax-value">1257L</span>
            </div>
            <div className="tax-item">
              <span className="tax-label">Tax Paid YTD</span>
              <span className="tax-value">$3,600</span>
            </div>
            <Button variant="ghost" fullWidth>View Tax Documents</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeSalary;