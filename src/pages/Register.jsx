// src/pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase.js'; // Ensure .js extension is here if needed
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore'; 

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      // 1. Authenticate the user (creates Firebase Auth record)
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2. Create the User Profile Document in Firestore (P2.2.3)
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: email,
        businessName: businessName,
        fullName: fullName,
        role: 'admin',
        createdAt: new Date(),
      });
      
      console.log('Registration and Profile Creation successful!');
      navigate('/dashboard'); 

    } catch (err) {
      // Handle Firebase errors
      setError(err.message);
      console.error(err);
    }
  };

  return (
    // ... [The entire HTML/JSX form code for the registration page goes here] ...
    <div className="min-h-screen flex items-center justify-center bg-background-light p-4">
      
      {/* Registration Card - aligns with the design's registration section */}
      <div className="w-full max-w-lg bg-white p-10 rounded-xl shadow-2xl">
        
        <h1 className="text-3xl font-bold text-primary mb-2">P PayGrace</h1>
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Register Your Organization</h2>
        <p className="text-gray-500 mb-8">Let's get your business connected to the world.</p>

        {error && <div className="p-3 mb-4 text-red-700 bg-red-100 border border-red-200 rounded">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-6">
          
          {/* Business Name */}
          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">Business Name</label>
            <input
              id="businessName"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              placeholder="Company Name (Required)"
            />
          </div>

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
              placeholder="you@example.com (Required)"
            />
          </div>

          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Your Full Name</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
              placeholder="John Doe (Required)"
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
              placeholder="Must be at least 6 characters"
            />
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-primary hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account? 
            <Link to="/login" className="font-medium text-accent hover:text-primary ml-1">
              Sign In.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;