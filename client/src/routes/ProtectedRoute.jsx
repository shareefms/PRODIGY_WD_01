import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../state/AuthContext.jsx';

export function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="status-text">Checking your session...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles?.length && !roles.includes(user.role)) {
    return (
      <section className="narrow-panel">
        <p className="eyebrow">Access denied</p>
        <h1>This area is restricted.</h1>
        <p>Your account does not have permission to view this route.</p>
      </section>
    );
  }

  return children;
}
