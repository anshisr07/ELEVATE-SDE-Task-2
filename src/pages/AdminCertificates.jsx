import React from 'react';
import { useCredVault } from '../context/CredVaultContext';

export default function AdminCertificates() {
  const { certificates, revokeCertificate } = useCredVault();

  return (
    <section className="table-card">
      <h2>Certificates</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Certificate ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>City</th>
              <th>State</th>
              <th>Issued On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((cert) => (
              <tr key={cert.id}>
                <td>{cert.id}</td>
                <td>{cert.name}</td>
                <td>{cert.phone}</td>
                <td>{cert.city}</td>
                <td>{cert.state}</td>
                <td>{cert.issuedOn}</td>
                <td>
                  <span className={`badge badge-${cert.status.toLowerCase()}`}>
                    {cert.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    disabled={cert.status === 'Revoked'}
                    onClick={() => revokeCertificate(cert.id)}
                  >
                    Revoke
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