import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken'));
  const [adminInfo, setAdminInfo] = useState(JSON.parse(localStorage.getItem('adminInfo')));

  const login = (token, info) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminInfo', JSON.stringify(info));
    setAdminToken(token);
    setAdminInfo(info);
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminInfo');
    setAdminToken(null);
    setAdminInfo(null);
  };

  return (
    <AuthContext.Provider value={{ adminToken, adminInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
