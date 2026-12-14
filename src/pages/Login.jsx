import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Login() {
  const [values, setValues] = useState({ email: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { dismissToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const update = event => setValues(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = event => {
    event.preventDefault();
    const result = login(values);
    if (!result.ok) return setError(result.message);
    dismissToast();
    navigate(location.state?.from || '/dashboard', { replace: true });
  };
  return <main className="auth-form-wrap"><div className="auth-form">
    <h1> Sign in</h1><p className="muted">Enter email to explore the patient dashboard. This is not a secure account.</p>
    <form onSubmit={submit} noValidate>
      <div className="form-group"><label htmlFor="login-email">Email</label><input id="login-email" name="email" type="email" autoComplete="email" className="form-control" value={values.email} onChange={update} required /></div>
      {error && <p className="field-error" role="alert">{error}</p>}
      <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Continue</button>
    </form>
    <p className="muted" style={{ marginTop: 18 }}>New patient? <Link to="/registration">Create a profile</Link></p>
  </div></main>;
}
