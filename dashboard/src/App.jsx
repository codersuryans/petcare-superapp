import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Veterinary from './pages/Veterinary';
import Shelter from './pages/Shelter';
import Inventory from './pages/Inventory';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import { AuthProvider, AuthContext } from './context/AuthContext';

function AppContent() {
  const { adminToken } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/login" element={!adminToken ? <Login /> : <Navigate to="/" />} />
      <Route path="/" element={adminToken ? <Layout /> : <Navigate to="/login" />}>
        <Route index element={<Dashboard />} />
        <Route path="veterinary" element={<Veterinary />} />
        <Route path="shelter" element={<Shelter />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
