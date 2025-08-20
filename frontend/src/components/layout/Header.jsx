// =========================================================
// File: Header.jsx
// Purpose: Header component for HR Prototype with user info and navigation
// Target: Windows (local dev) → future Linux/WSL
// Config: Styling and layout pulled from theme configuration
// Standards: See dev_standards.md
// =========================================================

import React from 'react';
import { Bell, Search, User, Settings } from 'lucide-react';

// ==============================
// Setup Block
// ==============================
// Purpose: Define component imports and configuration

const Header = ({ user, onLogout }) => {
  // ==============================
  // Main Logic Block
  // ==============================
  // Purpose: Render header with user info and navigation elements

  // Get user display name and role
  const displayName = user?.username || 'User';
  const userRole = user?.role || 'employee';
  const capitalizedRole = userRole.charAt(0).toUpperCase() + userRole.slice(1);

  // ==============================
  // Finalization Block
  // ==============================
  // Purpose: Render the header component

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Search */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search employees, positions..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
            />
          </div>
        </div>

        {/* Right side - User info and actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Settings */}
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings className="h-5 w-5" />
          </button>

          {/* User info */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{displayName}</p>
              <p className="text-xs text-gray-500">{capitalizedRole}</p>
            </div>
            <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-primary-600" />
            </div>
          </div>

          {/* Logout button */}
          <button
            onClick={onLogout}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;