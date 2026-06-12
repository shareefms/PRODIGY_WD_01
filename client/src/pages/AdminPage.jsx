import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client.js';

export default function AdminPage() {
  const [adminData, setAdminData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/users/admin')
      .then(setAdminData)
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <section className="dashboard">
      <div>
        <p className="eyebrow">Role-based access</p>
        <h1>Admin console</h1>
        <p>This route renders only for users with the admin role.</p>
      </div>

      <article className="info-panel">
        <h2>Admin API response</h2>
        {error && <p className="form-error">{error}</p>}
        {adminData ? (
          <pre>{JSON.stringify(adminData, null, 2)}</pre>
        ) : (
          <p className="status-text">Loading admin-only data...</p>
        )}
      </article>
    </section>
  );
}
