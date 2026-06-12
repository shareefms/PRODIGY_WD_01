import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../state/AuthContext.jsx';

export default function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/users/profile')
      .then(setProfile)
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <section className="dashboard">
      <div>
        <p className="eyebrow">Protected route</p>
        <h1>Welcome, {user.name}.</h1>
        <p>
          You are signed in as <strong>{user.role}</strong>.
        </p>
      </div>

      <article className="info-panel">
        <h2>Session check</h2>
        {error && <p className="form-error">{error}</p>}
        {profile ? (
          <pre>{JSON.stringify(profile, null, 2)}</pre>
        ) : (
          <p className="status-text">Loading protected API data...</p>
        )}
      </article>
    </section>
  );
}
