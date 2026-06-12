import { useState } from 'react';

export default function AuthForm({ mode, onSubmit }) {
  const isRegister = mode === 'register';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await onSubmit(isRegister ? formData : { email: formData.email, password: formData.password });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {isRegister && (
        <label>
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={updateField}
            required
          />
        </label>
      )}

      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={formData.email}
          onChange={updateField}
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          minLength={8}
          value={formData.password}
          onChange={updateField}
          required
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? 'Please wait...' : isRegister ? 'Create account' : 'Log in'}
      </button>
    </form>
  );
}
