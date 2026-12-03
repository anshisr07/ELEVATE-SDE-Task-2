import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero-card">
      <h1>CredVault</h1>
      <p className="tagline">Certificate Issuing &amp; Verification Platform</p>
      <div className="hero-actions">
        <Link to="/request" className="btn btn-primary">
          Request Certificate
        </Link>
        <Link to="/track" className="btn btn-secondary">
          Track Application
        </Link>
        <Link to="/verify" className="btn btn-secondary">
          Verify Certificate
        </Link>
      </div>
    </section>
  );
}