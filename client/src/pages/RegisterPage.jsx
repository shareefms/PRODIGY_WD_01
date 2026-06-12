import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm.jsx';
import { useAuth } from '../state/AuthContext.jsx';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleRegister(formData) {
    await register(formData);
    navigate('/dashboard', { replace: true });
  }

  return (
    <section className="narrow-panel">
      <p className="eyebrow">Create your account</p>
      <h1>Register to continue.</h1>
      <AuthForm mode="register" onSubmit={handleRegister} />
      <p className="switch-auth">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}
