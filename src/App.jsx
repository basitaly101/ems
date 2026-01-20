import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Login from './pages/Login';

// Admin Components
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/Dashboard';
import EmployeeManagement from './components/admin/EmployeeManagement';
import AttendanceManagement from './components/admin/AttendanceManagement';
import SalaryManagement from './components/admin/SalaryManagement';
import TaskManagement from './components/admin/TaskManagement';
import LeaveManagement from './components/admin/LeaveManagement';
import AdminProfile from './components/admin/Profile';

// Employee Components
import EmployeeLayout from './components/employee/EmployeeLayout';
import EmployeeDashboard from './components/employee/Dashboard';
import EmployeeAttendance from './components/employee/Attendance';
import EmployeeTasks from './components/employee/Tasks';
import EmployeeSalary from './components/employee/Salary';
import EmployeeProfile from './components/employee/Profile';

import './styles/main.css';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} />;
  }
  
  return children;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="app">
            <Routes>
              <Route path="/login" element={<Login />} />
              
              <Route path="/admin/*" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminLayout>
                    <Routes>
                      <Route index element={<AdminDashboard />} />
                      <Route path="employees" element={<EmployeeManagement />} />
                      <Route path="attendance" element={<AttendanceManagement />} />
                      <Route path="salary" element={<SalaryManagement />} />
                      <Route path="tasks" element={<TaskManagement />} />
                      <Route path="leave" element={<LeaveManagement />} />
                      <Route path="profile" element={<AdminProfile />} />
                      <Route path="*" element={<Navigate to="/admin" />} />
                    </Routes>
                  </AdminLayout>
                </ProtectedRoute>
              } />
              
              <Route path="/employee/*" element={
                <ProtectedRoute allowedRoles={['employee']}>
                  <EmployeeLayout>
                    <Routes>
                      <Route index element={<EmployeeDashboard />} />
                      <Route path="attendance" element={<EmployeeAttendance />} />
                      <Route path="tasks" element={<EmployeeTasks />} />
                      <Route path="salary" element={<EmployeeSalary />} />
                      <Route path="profile" element={<EmployeeProfile />} />
                      <Route path="*" element={<Navigate to="/employee" />} />
                    </Routes>
                  </EmployeeLayout>
                </ProtectedRoute>
              } />
              
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;