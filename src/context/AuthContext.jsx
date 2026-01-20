import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('ems_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, role) => {
    const demoUsers = {
      admin: {
        id: 'ADM001',
        email: 'admin@company.com',
        name: 'Alex Johnson',
        role: 'admin',
        department: 'HR Management',
        avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=4361ee&color=fff',
        joinDate: '2022-01-15'
      },
      employee: {
        id: 'EMP001',
        email: 'employee@company.com',
        name: 'Sarah Miller',
        role: 'employee',
        department: 'Software Development',
        position: 'Senior Developer',
        avatar: 'https://ui-avatars.com/api/?name=Sarah+Miller&background=7209b7&color=fff',
        joinDate: '2023-03-10'
      }
    };

    const user = demoUsers[role] || demoUsers.employee;
    setUser(user);
    localStorage.setItem('ems_user', JSON.stringify(user));
    
    return { success: true, user };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ems_user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('ems_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);