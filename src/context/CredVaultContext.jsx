import React, { createContext, useContext, useState } from 'react';

const CredVaultContext = createContext();

const INITIAL_APPLICATIONS = [
  {
    id: '#APP-0001',
    name: 'Aarav Sharma',
    phone: '9876543210',
    gender: 'Male',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    status: 'Pending',
    submissionDate: '2026-12-01',
  },
  {
    id: '#APP-0002',
    name: 'Priya Verma',
    phone: '9123456780',
    gender: 'Female',
    city: 'Bengaluru',
    state: 'Karnataka',
    status: 'Approved',
    submissionDate: '2026-11-28',
  },
  {
    id: '#APP-0003',
    name: 'Rohan Nair',
    phone: '9988776655',
    gender: 'Male',
    city: 'Kochi',
    state: 'Kerala',
    status: 'Rejected',
    submissionDate: '2026-11-25',
  },
];

const INITIAL_CERTIFICATES = [
  {
    id: '#CERT-0001',
    name: 'Priya Verma',
    phone: '9123456780',
    city: 'Bengaluru',
    state: 'Karnataka',
    issuedOn: '2026-11-29',
    status: 'Valid',
  },
  {
    id: '#CERT-0002',
    name: 'Kabir Mehta',
    phone: '9012345678',
    city: 'Mumbai',
    state: 'Maharashtra',
    issuedOn: '2026-11-20',
    status: 'Revoked',
  },
];

export function CredVaultProvider({ children }) {
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [certificates, setCertificates] = useState(INITIAL_CERTIFICATES);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const submitApplication = (formData) => {
    const nextNum = String(applications.length + 1).padStart(4, '0');
    const newId = `#APP-${nextNum}`;
    const today = new Date().toISOString().split('T')[0];

    const newApp = {
      id: newId,
      ...formData,
      status: 'Pending',
      submissionDate: today,
    };

    setApplications((prev) => [newApp, ...prev]);
    return newId;
  };

  const issueCertificate = (appId) => {
    const targetApp = applications.find((a) => a.id === appId);
    if (!targetApp || targetApp.status !== 'Pending') return;

    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status: 'Approved' } : app))
    );

    const nextCertNum = String(certificates.length + 1).padStart(4, '0');
    const newCert = {
      id: `#CERT-${nextCertNum}`,
      name: targetApp.name,
      phone: targetApp.phone,
      city: targetApp.city,
      state: targetApp.state,
      issuedOn: new Date().toISOString().split('T')[0],
      status: 'Valid',
    };

    setCertificates((prev) => [newCert, ...prev]);
  };

  const rejectApplication = (appId) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status: 'Rejected' } : app))
    );
  };

  const revokeCertificate = (certId) => {
    setCertificates((prev) =>
      prev.map((cert) => (cert.id === certId ? { ...cert, status: 'Revoked' } : cert))
    );
  };

  const loginAdmin = (username, password) => {
    if (username === 'admin' && password === 'admin') {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => setIsAdminAuthenticated(false);

  return (
    <CredVaultContext.Provider
      value={{
        applications,
        certificates,
        isAdminAuthenticated,
        submitApplication,
        issueCertificate,
        rejectApplication,
        revokeCertificate,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </CredVaultContext.Provider>
  );
}

export const useCredVault = () => useContext(CredVaultContext);