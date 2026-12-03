import React from 'react';
import { useCredVault } from '../context/CredVaultContext';

export default function AdminApplications() {
  const { applications, issueCertificate, rejectApplication } = useCredVault();

  return (
    <section className="table-card">
      <h2>Applications</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>City</th>
              <th>State</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>{app.name}</td>
                <td>{app.phone}</td>
                <td>{app.gender}</td>
                <td>{app.city}</td>
                <td>{app.state}</td>
                <td>
                  <span className={`badge badge-${app.status.toLowerCase()}`}>
                    {app.status}
                  </span>
                </td>
                <td className="action-cell">
                  <button
                    className="btn btn-sm btn-success"
                    disabled={app.status !== 'Pending'}
                    onClick={() => issueCertificate(app.id)}
                  >
                    Issue
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    disabled={app.status !== 'Pending'}
                    onClick={() => rejectApplication(app.id)}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}