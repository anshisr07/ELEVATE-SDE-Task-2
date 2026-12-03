import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RequestCertificate from './pages/RequestCertificate';
import TrackApplication from './pages/TrackApplication';
import VerifyCertificate from './pages/VerifyCertificate';
import AdminLogin from './pages/AdminLogin';
import AdminApplications from './pages/AdminApplications';
import AdminCertificates from './pages/AdminCertificates';
import { useCredVault } from './context/CredVaultContext';

function ProtectedAdminRoute({ children }) {
  const { isAdminAuthenticated } = useCredVault();
  return isAdminAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/request" element={<RequestCertificate />} />
          <Route path="/track" element={<TrackApplication />} />
          <Route path="/verify" element={<VerifyCertificate />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/applications"
            element={
              <ProtectedAdminRoute>
                <AdminApplications />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/certificates"
            element={
              <ProtectedAdminRoute>
                <AdminCertificates />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}