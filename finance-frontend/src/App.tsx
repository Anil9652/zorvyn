import './index.css';
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import RecordsPage from './pages/RecordsPage';
import UsersPage from './pages/UsersPage';
import ProfilePage from './pages/ProfilePage';
import Forbidden from './pages/Forbidden';

// Components
import PrivateRoute from './components/PrivateRoute';
import RoleRoute from './components/RoleRoute';
import NotFound from './pages/NotFound';
import { Role } from './types';

function App() {
  // Removed auto-login from storage to always show login page first
  // const loadFromStorage = useAuthStore((state) => state.loadFromStorage);

  // useEffect(() => {
  //   loadFromStorage();
  // }, [loadFromStorage]);

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/403" element={<Forbidden />} />
        
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={
            <RoleRoute allowedRoles={[Role.VIEWER, Role.ANALYST, Role.ADMIN]}>
              <DashboardPage />
            </RoleRoute>
          } />
          <Route path="/records" element={<RecordsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/users" element={
            <RoleRoute allowedRoles={[Role.ADMIN]}>
              <UsersPage />
            </RoleRoute>
          } />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
