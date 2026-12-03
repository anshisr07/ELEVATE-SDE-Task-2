import React, { useState } from 'react';
import { useCredVault } from '../context/CredVaultContext';

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
];

export default function RequestCertificate() {
  const { submitApplication } = useCredVault();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    gender: '',
    city: '',
    state: '',
  });
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.phone.trim() || !form.gender || !form.city.trim() || !form.state) {
      setError('All fields are required. Please complete every field before submitting.');
      return;
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    const appId = submitApplication({
      name: form.name.trim(),
      phone: form.phone.trim(),
      gender: form.gender,
      city: form.city.trim(),
      state: form.state,
    });

    setSubmittedId(appId);
    setForm({ name: '', phone: '', gender: '', city: '', state: '' });
  };

  return (
    <section className="card">
      <h2>Request Certificate</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {submittedId && (
        <div className="alert alert-success">
          <p><strong>Application submitted successfully!</strong></p>
          <p>Application ID: <strong>{submittedId}</strong></p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="form-grid" noValidate>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter full name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <div className="radio-row">
            {['Male', 'Female', 'Other'].map((g) => (
              <label key={g} className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={handleChange}
                />
                {g}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="Enter city"
            value={form.city}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="state">State</label>
          <select id="state" name="state" value={form.state} onChange={handleChange}>
            <option value="">-- Select State --</option>
            {STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </section>
  );
}