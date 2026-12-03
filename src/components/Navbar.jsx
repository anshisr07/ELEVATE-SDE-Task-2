import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCredVault } from '../context/CredVaultContext';

export default function Navbar() {
  const { isAdminAuthenticated, logoutAdmin } = useCredVault();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand">
          CredVault
        </Link>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/request">Request</NavLink>
          <NavLink to="/track">Track</NavLink>
          <NavLink to="/verify">Verify</NavLink>
          {isAdminAuthenticated ? (
            <>
              <NavLink to="/admin/applications">Applications</NavLink>
              <NavLink to="/admin/certificates">Certificates</NavLink>
              <button onClick={handleLogout} className="btn-link">
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/admin/login">Admin Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}