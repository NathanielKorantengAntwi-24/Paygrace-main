// src/App.jsx

// We only need to import the components and router utilities
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout'; 

// Placeholder Components (Defined within this file)
const Login = () => <div className="text-center p-8 text-2xl">Login Page Component</div>;
const Register = () => <div className="text-center p-8 text-2xl">Registration Page Component</div>;
const DashboardContent = () => <div className="text-center text-gray-600">This is where the KPI cards and charts will go.</div>;


function App() {
  // This function now returns ONLY the router structure
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Authenticated Routes wrapped in Layout */}
      <Route path="/dashboard" element={<Layout><DashboardContent /></Layout>} />
      
      {/* Fallback Route */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
}

export default App;