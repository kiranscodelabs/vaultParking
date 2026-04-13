import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Authentication
import LoginPage from './authentication/LoginPage';

// Pages
import Dashboard from './pages/Dashboard';
import MapPage from './pages/MapPage'; 
import ProfilePage from './pages/ProfilePage';
// import BookingsPage from './pages/BookingsPage';
import AdminDashboard from './pages/AdminDashboard'; 

// Components
import CheckoutPage from './components/CheckoutPage';
import { applyTheme } from './utils/theme';

/**
 * 🛰️ Smart Redirector
 * Directs to Admin Dashboard ONLY if they are an admin.
 * Otherwise, everyone else lands on the standard Dashboard.
 */
const RootRedirect = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <Navigate to="/login" replace />;
  
  // Only Owners go to Admin Panel, everyone else to standard Dashboard
  return user.role === 'admin' 
    ? <Navigate to="/admin-dashboard" replace /> 
    : <Navigate to="/dashboard" replace />;
};

/**
 * 🛡️ ProtectedRoute 
 * Allows ANY authenticated user (User OR Admin) to access standard features.
 */
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

/**
 * 👑 AdminRoute (The Security Gate)
 * ONLY allows users with role 'admin' (Parking Space Owners).
 * If a regular user tries to access this, they get kicked back to their dashboard.
 */
const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <Navigate to="/login" replace />;
  
  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('app-theme') || 'uber';
    applyTheme(savedTheme);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Logic-based entry point */}
        <Route path="/" element={<RootRedirect />} />

        {/* --- RESTRICTED: PARKING SPACE OWNERS ONLY --- */}
        <Route 
          path="/admin-dashboard" 
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } 
        />

        {/* --- STANDARD: USERS & OWNERS CAN ACCESS --- */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/map" element={<ProtectedRoute><MapPage /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} /> 
        {/* <Route path="/bookings" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />  */}
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} /> 

        {/* Catch-all */}
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;