// =========================================================
// File: MainLayout.jsx
// Purpose: Main layout component combining sidebar and header for HR Prototype
// Target: Windows (local dev) → future Linux/WSL
// Config: Layout configuration pulled from theme settings
// Standards: See dev_standards.md
// =========================================================

import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

// ==============================
// Setup Block
// ==============================
// Purpose: Define component imports and configuration

const MainLayout = ({ user, onLogout, children }) => {
  // ==============================
  // Main Logic Block
  // ==============================
  // Purpose: Render the main layout with sidebar and header

  // Responsive layout configuration
  const isMobile = window.innerWidth < 768; // Simple mobile detection

  // ==============================
  // Finalization Block
  // ==============================
  // Purpose: Render the layout component

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${
        isMobile ? 'fixed inset-y-0 left-0 z-50 transform' : 'relative'
      }`}>
        <Sidebar user={user} onLogout={onLogout} />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header user={user} onLogout={onLogout} />

        {/* Page content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page content container with fade-in animation */}
            <div className="animate-fade-in">
              {children}
            </div>
          </div>
        </main>
      </div>

      {/* Mobile overlay */}
      {isMobile && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 md:hidden">
          {/* Overlay for mobile menu */}
        </div>
      )}
    </div>
  );
};

export default MainLayout;