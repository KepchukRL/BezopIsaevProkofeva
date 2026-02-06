import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('guest');
  const [isLoading, setIsLoading] = useState(true);

  // При загрузке проверяем localStorage
  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated') === 'true';
    const role = localStorage.getItem('userRole') || 'guest';
    
    setIsAuthenticated(auth);
    setUserRole(role);
    setIsLoading(false);
  }, []);

  // Функция для входа
  const login = (role) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
    setIsAuthenticated(true);
    setUserRole(role);
  };

  // Функция для выхода
  const logout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setUserRole('guest');
  };

  const value = {
    isAuthenticated,
    userRole,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};