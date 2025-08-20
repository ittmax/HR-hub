import React from 'react';
import './Header.css';

function Header({ user, onLogout }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">HR Prototype</h1>
          <span className="user-role">{user.role.toUpperCase()}</span>
        </div>

        <nav className="header-nav">
          <a href="/dashboard" className="nav-link">Dashboard</a>
          <a href="/applications" className="nav-link">Applications</a>
        </nav>

        <div className="header-right">
          <span className="user-info">
            Welcome, {user.username}!
          </span>
          <button
            onClick={onLogout}
            className="logout-button"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;