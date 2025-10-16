// src/pages/DashboardContent.jsx

import React from 'react';

const DashboardContent = () => {
  // P3.1.1: This will eventually hold all the KPI cards, charts, and tables.
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      <p className="text-gray-600">This is the secure, authenticated area. We will build the high-fidelity dashboard components here next.</p>
    </div>
  );
};

export default DashboardContent; // <-- CRITICAL: This is the missing 'default' export