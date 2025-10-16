// src/App.jsx (UPDATED)

import { Routes, Route, Navigate } from 'react-router-dom'; // <-- ADD Navigate
import Layout from './components/Layout'; 
import { useAuth } from './context/AuthContext'; // <-- NEW IMPORT: useAuth
import Register from './pages/Register';
import Login from './pages/Login';
import DashboardContent from './pages/DashboardContent';


function App() {
  const { user } = useAuth(); // <-- Get user state

  return (
    <Routes>
      {/* Public Routes - Accessible whether logged in or out */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Authenticated Routes (The "Private Route" logic)
        If user exists, show Layout, otherwise redirect to /login
      */}
      <Route 
        path="/dashboard" 
        element={
          user 
            ? <Layout><DashboardContent /></Layout> 
            : <Navigate to="/login" replace /> 
        } 
      />
      
      {/* Fallback Route: Redirects '/' and any unknown paths to the correct public path */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />

    </Routes>
  );
}

export default App;