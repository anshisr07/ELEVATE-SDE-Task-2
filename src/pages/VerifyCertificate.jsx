import React, { useState } from 'react';
import { useCredVault } from '../context/CredVaultContext';

export default function VerifyCertificate() {
  const { certificates } = useCredVault();
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const cleaned = certId.trim().toUpperCase();
    if (!cleaned) {
      setError('Please enter a Certificate ID.');
      return;
    }

    const normalized = cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
    const found = certificates.find((c) => c.id.toUpperCase() === normalized);

    if (!found) {
      setError('Certificate Not Found.');
    } else {
      setResult(found);
    }
  };

  return (
    <section className="card">
      <h2>Verify Certificate</h2>
      <form onSubmit={handleVerify} className="inline-form">
        <input
          type="text"
          placeholder="e.g. #CERT-0001"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Verify
        </button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {result && (
        <div className="result-box">
          <p><strong>Certificate ID:</strong> {result.id}</p>
          <p><strong>Name:</strong> {result.name}</p>
          <p><strong>Phone:</strong> {result.phone}</p>
          <p><strong>Issued on Date:</strong> {result.issuedOn}</p>
          <p>
            <strong>Status:</strong>{' '}
            <span className={`badge badge-${result.status.toLowerCase()}`}>
              {result.status}
            </span>
          </p>
        </div>
      )}
    </section>
  );
}