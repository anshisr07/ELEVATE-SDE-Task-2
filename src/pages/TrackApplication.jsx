import React, { useState } from 'react';
import { useCredVault } from '../context/CredVaultContext';

export default function TrackApplication() {
  const { applications } = useCredVault();
  const [queryId, setQueryId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const cleaned = queryId.trim().toUpperCase();
    if (!cleaned) {
      setError('Please enter an Application ID.');
      return;
    }

    const normalized = cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
    const found = applications.find((app) => app.id.toUpperCase() === normalized);

    if (!found) {
      setError(`Application ID "${queryId.trim()}" was not found.`);
    } else {
      setResult(found);
    }
  };

  return (
    <section className="card">
      <h2>Track Application</h2>
      <form onSubmit={handleTrack} className="inline-form">
        <input
          type="text"
          placeholder="e.g. #APP-0001"
          value={queryId}
          onChange={(e) => setQueryId(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Track
        </button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {result && (
        <div className="result-box">
          <p><strong>Application ID:</strong> {result.id}</p>
          <p><strong>Name:</strong> {result.name}</p>
          <p>
            <strong>Status:</strong>{' '}
            <span className={`badge badge-${result.status.toLowerCase()}`}>
              {result.status}
            </span>
          </p>
          <p><strong>Submission Date:</strong> {result.submissionDate}</p>
        </div>
      )}
    </section>
  );
}