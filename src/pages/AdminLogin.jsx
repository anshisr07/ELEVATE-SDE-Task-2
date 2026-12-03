import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCredVault } from '../context/CredVaultContext';

export default function AdminLogin() {
  const { loginAdmin } = useCredVault();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Username and Password are required.');
      return;
    }

    const success = loginAdmin(username.trim(), password);
    if (success) {
      navigate('/admin/applications');
    } else {
      setError('Invalid credentials. Use username "admin" and password "admin".');
    }
  };

  return (
    <section className="card narrow-card">
      <h2>Admin Login</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="admin"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </section>
  );
}