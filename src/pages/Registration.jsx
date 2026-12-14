import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Registration() {
  const [values, setValues] = useState({ firstName: '', lastName: '', email: '', accepted: false });
  const [errors, setErrors] = useState({});
  const { dismissToast } = useApp();
  const { register } = useAuth();
  const navigate = useNavigate();
  const update = event => setValues(previous => ({ ...previous, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }));
  const submit = event => {
    event.preventDefault();
    const next = {};
    if (values.firstName.trim().length < 2) next.firstName = 'Enter at least 2 characters.';
    if (values.lastName.trim().length < 2) next.lastName = 'Enter at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email address.';
    if (!values.accepted) next.accepted = 'Please accept the Terms & Privacy Policy.';
    setErrors(next);
    if (!Object.keys(next).length) {
      register(values);
      dismissToast();
      navigate('/dashboard');
    }
  };
  const input = (name, type = 'text') => ({ name, type, value: values[name], onChange: update, 'aria-invalid': Boolean(errors[name]) });
  const error = name => errors[name] && <small className="field-error">{errors[name]}</small>;
  return (
    <div className="auth-form-wrap">
      <div className="auth-form reveal">
        <h1>Create a profile</h1>
        <p className="muted">This profile is for demonstration only and does not create a secure account. Please use sample information.</p>
        <form onSubmit={submit} noValidate>
          <div className="form-grid">
            <div className="form-group"><label htmlFor="firstName">First name</label><input id="firstName" className="form-control" placeholder="Jane" autoComplete="given-name" {...input('firstName')} />{error('firstName')}</div>
            <div className="form-group"><label htmlFor="lastName">Last name</label><input id="lastName" className="form-control" placeholder="Doe" autoComplete="family-name" {...input('lastName')} />{error('lastName')}</div>
          </div>
          <div className="form-group"><label htmlFor="email">Email</label><input id="email" className="form-control" placeholder="you@example.com" autoComplete="email" {...input('email', 'email')} />{error('email')}</div>
          <label className="checkbox-row" style={{ margin: '8px 0 20px' }}>
            <input name="accepted" type="checkbox" checked={values.accepted} onChange={update} /> I agree to the Terms &amp; Privacy Policy
          </label>{error('accepted')}
          {errors.form && <p className="field-error" role="alert">{errors.form}</p>}
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Create profile</button>
        </form>
      </div>
    </div>
  );
}
