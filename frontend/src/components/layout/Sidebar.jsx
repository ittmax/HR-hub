// =========================================================
// File: Sidebar.jsx
// Purpose: Navigation sidebar component for HR Prototype with role-based menu items
// Target: Windows (local dev) → future Linux/WSL
// Config: Menu items and styling pulled from theme configuration
// Standards: See dev_standards.md
// =========================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Star,
  Clock
} from 'lucide-react';

// ==============================
// Setup Block
// ==============================
// Purpose: Define component imports and configuration

const Sidebar = ({ user, onLogout }) => {
  const location = useLocation();

  // ==============================
  // Main Logic Block
  // ==============================
  // Purpose: Define navigation items and render sidebar based on user role

  // Define navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      {
        path: '/dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
        roles: ['employee', 'admin']
      }
    ];

    const employeeItems = [
      {
        path: '/applications',
        label: 'Applications',
        icon: FileText,
        roles: ['employee', 'admin']
      },
      {
        path: '/absences',
        label: 'My Absences',
        icon: Calendar,
        roles: ['employee']
      },
      {
        path: '/reviews',
        label: 'My Reviews',
        icon: Star,
        roles: ['employee']
      },
      {
        path: '/timeoff',
        label: 'Time Off',
        icon: Clock,
        roles: ['employee']
      }
    ];

    const adminItems = [
      {
        path: '/employees',
        label: 'Employees',
        icon: Users,
        roles: ['admin']
      },
      {
        path: '/positions',
        label: 'Positions',
        icon: Briefcase,
        roles: ['admin']
      },
      {
        path: '/absences-admin',
        label: 'Absence Requests',
        icon: Calendar,
        roles: ['admin']
      },
      {
        path: '/applications-admin',
        label: 'Applications',
        icon: FileText,
        roles: ['admin']
      },
      {
        path: '/manager/reviews',
        label: 'Performance Reviews',
        icon: Star,
        roles: ['admin']
      },
      {
        path: '/manager/timeoff',
        label: 'Time-Off Requests',
        icon: Clock,
        roles: ['admin']
      },
      {
        path: '/analytics',
        label: 'Analytics',
        icon: BarChart3,
        roles: ['admin']
      }
    ];

    let items = [...baseItems];

    if (user?.role === 'admin') {
      items = [...items, ...adminItems];
    } else {
      items = [...items, ...employeeItems];
    }

    return items.filter(item => item.roles.includes(user?.role));
  };

  const navigationItems = getNavigationItems();

  // Check if current path matches navigation item
  const isActivePath = (path) => {
    return location.pathname === path;
  };

  // ==============================
  // Finalization Block
  // ==============================
  // Purpose: Render the sidebar component

  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-white">
          {import.meta.env.VITE_APP_TITLE || 'HR Portal'}
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Welcome, {user?.username || 'User'}
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActivePath(item.path);

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={onLogout}
          className="flex items-center space-x-3 px-4 py-3 w-full text-left text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors duration-200"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;