// src/components/Layout.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Payments', path: '/payments' },
  { name: 'Invoices', path: '/invoices' },
  { name: 'Users', path: '/users' },
  { name: 'Settings', path: '/settings' },
];

function Layout({ children }) {
  return (
    // 1. Full screen container with light background
    <div className="flex h-screen bg-background-light">
      
      {/* 2. Sidebar (Fixed, Dark Background using 'primary' color) */}
      <aside className="w-64 bg-primary text-white flex flex-col p-4 shadow-xl">
        
        {/* Logo/Branding */}
        <h1 className="text-2xl font-bold mb-8 flex items-center">
          <span className="text-accent mr-1">P</span>ayGrace
        </h1>

        {/* Navigation Links */}
        <nav className="flex-grow">
          <ul>
            {navItems.map((item) => (
              <li key={item.name} className="mb-2">
                <Link 
                  to={item.path} 
                  className="flex items-center p-3 rounded-lg hover:bg-white hover:text-primary transition-colors duration-200"
                >
                  {/* Placeholder for Icon */}
                  <span className="mr-3">📊</span> 
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="mt-auto">
          <button className="w-full p-3 rounded-lg text-left hover:bg-red-700 transition-colors duration-200">
            Log Out
          </button>
        </div>

      </aside>

      {/* 3. Main Content Area */}
      <main className="flex-grow overflow-auto">
        {/* Header (White background, sticky) */}
        <header className="bg-white p-4 shadow-md flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>
          <div className="flex items-center">
            <span className="mr-4 text-gray-700 font-medium">Golden Tulip Accra</span>
            <div className="w-8 h-8 rounded-full bg-gray-300 mr-2"></div>
            <button className="text-gray-600 hover:text-primary">🔔</button>
          </div>
        </header>

        {/* Content of the specific route (e.g., Dashboard, Payments view) */}
        <div className="p-6">
          {children}
        </div>
      </main>

    </div>
  );
}

export default Layout;