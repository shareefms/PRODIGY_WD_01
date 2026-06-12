import { Link } from 'react-router-dom';
import { LockKeyhole, ShieldCheck, UsersRound } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Secure MERN authentication</p>
        <h1>Register, log in, and access protected routes safely.</h1>
        <p>
          This app uses bcrypt password hashing, JWT sessions in HTTP-only cookies,
          protected API middleware, and role-based access control.
        </p>
        <div className="hero-actions">
          {user ? (
            <Link className="primary-button" to="/dashboard">
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link className="primary-button" to="/register">
                Create account
              </Link>
              <Link className="secondary-button" to="/login">
                Log in
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="feature-grid" aria-label="Authentication features">
        <article>
          <LockKeyhole aria-hidden="true" />
          <h2>Password hashing</h2>
          <p>Passwords are hashed with bcrypt before they ever reach the database.</p>
        </article>
        <article>
          <ShieldCheck aria-hidden="true" />
          <h2>Protected routes</h2>
          <p>Both React routes and Express endpoints check for an active session.</p>
        </article>
        <article>
          <UsersRound aria-hidden="true" />
          <h2>Role access</h2>
          <p>Admin-only screens and API routes are guarded by role checks.</p>
        </article>
      </div>
    </section>
  );
}
