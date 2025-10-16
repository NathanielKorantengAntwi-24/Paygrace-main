// src/context/AuthContext.jsx

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase'; 
// 1. Create the Context
const AuthContext = createContext();

// Hook to use the context easily
export const useAuth = () => useContext(AuthContext);

// 2. The Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 3. Listener for Firebase Auth State Changes
  useEffect(() => {
    // This is Firebase's official method to check if a user is logged in
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Clean-up function
    return () => unsubscribe();
  }, []);

  const value = { user, loading };

  // 4. Show a loading screen while Firebase checks the user status
  // For a high-fidelity design, you would show a proper spinner here
  if (loading) {
    return <div className="flex items-center justify-center h-screen text-lg font-semibold text-primary">Loading Application...</div>;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};