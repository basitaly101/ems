import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/shared/Card';
import InputField from '../components/shared/InputField';
import Button from '../components/shared/Button';
import './styles/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('employee');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        throw new Error('Please fill in all fields');
      }

      const result = login(email, password, role);
      
      if (result.success) {
        navigate(role === 'admin' ? '/admin' : '/employee');
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (demoRole) => {
    setRole(demoRole);
    setEmail(demoRole === 'admin' ? 'admin@company.com' : 'employee@company.com');
    setPassword('password123');
  };

  return (
    <div className="login-page">
      <div className="login-background"></div>
      
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <div className="brand-logo">🏢</div>
            <div className="brand-text">
              <h1>Employee Management</h1>
              <p>Professional HR Management System</p>
            </div>
          </div>
          
          <div className="login-features">
            <div className="feature">
              <span className="feature-icon">👥</span>
              <div>
                <h3>Employee Management</h3>
                <p>Comprehensive employee records and tracking</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">📅</span>
              <div>
                <h3>Attendance System</h3>
                <p>Real-time attendance tracking and reporting</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">💰</span>
              <div>
                <h3>Payroll Processing</h3>
                <p>Automated salary and payment management</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-right">
          <Card className="login-card" variant="glass" padding="large">
            <div className="login-header">
              <h2>Welcome Back</h2>
              <p>Sign in to your account</p>
            </div>

            <div className="login-tabs">
              <button 
                className={`role-tab ${role === 'employee' ? 'active' : ''}`}
                onClick={() => setRole('employee')}
              >
                <span className="tab-icon">👤</span>
                <span>Employee</span>
              </button>
              <button 
                className={`role-tab ${role === 'admin' ? 'active' : ''}`}
                onClick={() => setRole('admin')}
              >
                <span className="tab-icon">👑</span>
                <span>Admin</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <InputField
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                icon="✉️"
              />

              <InputField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                icon="🔒"
              />

              <div className="form-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" className="forgot-link">Forgot password?</a>
              </div>

              {error && <div className="error-message">{error}</div>}

              <Button 
                type="submit" 
                fullWidth 
                loading={loading}
                className="login-btn"
                variant="primary"
              >
                {loading ? 'Signing in...' : `Sign In as ${role === 'admin' ? 'Administrator' : 'Employee'}`}
              </Button>

              <div className="demo-section">
                <p className="demo-label">Quick Demo:</p>
                <div className="demo-buttons">
                  <Button 
                    variant="outline" 
                    size="small"
                    onClick={() => handleDemoLogin('employee')}
                    fullWidth
                  >
                    Employee Demo
                  </Button>
                  <Button 
                    variant="outline" 
                    size="small"
                    onClick={() => handleDemoLogin('admin')}
                    fullWidth
                  >
                    Admin Demo
                  </Button>
                </div>
              </div>
            </form>

            <div className="login-footer">
              <p>© {new Date().getFullYear()} Employee Management System</p>
              <p className="version">v2.0 • Secure Login</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;