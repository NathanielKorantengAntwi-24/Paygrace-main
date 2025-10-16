// src/pages/Login.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase.js'; // Import auth instance
import { signInWithEmailAndPassword } from 'firebase/auth'; // Import sign-in function

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    
    try {
      // P2.3.2: Implement Firebase Login Logic
      await signInWithEmailAndPassword(auth, email, password);
      
      // Success: User is automatically logged in and context updates.
      console.log('Login successful!');
      navigate('/dashboard'); 
    } catch (err) {
      // Handle login errors (e.g., wrong password, user not found)
      setError(err.message);
      console.error(err);
    }
  };

  return (
    // Outer container: centered, uses background color from high-fidelity design
    <div className="min-h-screen flex items-center justify-center bg-background-light p-4">
      
      {/* Login Card - aligns with the design's registration/login section */}
      <div className="w-full max-w-lg bg-white p-10 rounded-xl shadow-2xl">
        
        <h1 className="text-3xl font-bold text-primary mb-2">P PayGrace</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Welcome Back</h2>
        <p className="text-gray-500 mb-8">Sign in to manage your organization's payments.</p>

        {error && <div className="p-3 mb-4 text-red-700 bg-red-100 border border-red-200 rounded">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              placeholder="Enter your password"
            />
          </div>

          <div className="text-sm text-right">
            <Link to="#" className="font-medium text-gray-600 hover:text-accent">
              Forgot Password?
            </Link>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-accent hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors"
          >
            Sign In
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account? 
            <Link to="/register" className="font-medium text-primary hover:text-accent ml-1">
              Register here.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login; // <-- CRITICAL: This line resolves the "export default" error