import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import { useAuth } from '../state/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  async function handleLogin(formData) {
    await login(formData);
    navigate(redirectTo, { replace: true });
  }

  return (
    <section className="narrow-panel">
      <p className="eyebrow">Welcome back</p>
      <h1>Log in securely.</h1>
      <AuthForm mode="login" onSubmit={handleLogin} />
      <p className="switch-auth">
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  );
}
