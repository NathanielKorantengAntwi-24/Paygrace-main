// src/App.jsx

import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout'; 
import { useAuth } from './context/AuthContext';
import Register from './pages/Register';
import Login from './pages/Login';
import DashboardContent from './pages/DashboardContent';

function App() {
  const { user } = useAuth(); // Get the logged-in user state

  return (
    <Routes>
      {/* Public Routes - Accessible whether logged in or out */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Private Route - Only accessible when logged in */}
      <Route 
        path="/dashboard" 
        element={
          user 
            ? <Layout><DashboardContent /></Layout> 
            : <Navigate to="/login" replace />
        } 
      />

      {/* Catch-all Route */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
    </Routes>
  );
}

export default App;
