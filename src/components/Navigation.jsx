import { useEffect, useRef, useState } from 'react';
import { navbarRoutes } from './routes';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

export function AppLink({ to, go, children, onClick, ...props }) {
  return (
    <a
      href={to}
      onClick={event => {
        event.preventDefault();
        onClick?.(event);
        go(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function Brand({ go }) {
  return (
    <AppLink to="/" go={go} className="brand">
      <span className="brand-mark" />
      <span className="brand-name">MediSphere</span>
    </AppLink>
  );
}

export default function Navigation({ go, active }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      setHidden(scrollY > 120 && scrollY > lastScroll.current);
      lastScroll.current = scrollY;
    };

    addEventListener('scroll', onScroll);
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`nav ${hidden ? 'is-hidden' : ''}`} aria-label="Primary">
        <Brand go={go} />
        <ul className="nav-links">
          {navbarRoutes.map(({ id, paths, label }) => (
            <li key={id}>
              <AppLink
                to={paths[0]}
                go={go}
                className={active === paths[0] ? 'active' : ''}
              >
                {label}
              </AppLink>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <AppLink to={user ? '/dashboard' : '/login'} go={go}>{user ? 'Dashboard' : 'Login'}</AppLink>
          {user && <button className="btn btn-secondary" onClick={logout}>Logout</button>}
          <AppLink to="/emergency" go={go} className="emergency-nav-link">Emergency</AppLink>
          <AppLink
            to="/appointment"
            go={go}
            className="btn btn-primary"
            style={{ padding: '10px 18px', fontSize: 13 }}
          >
            Book →
          </AppLink>
          <button
            className="nav-burger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        <button className="close" onClick={() => setOpen(false)} aria-label="Close menu">×</button>
        {navbarRoutes.map(({ id, paths, label }) => (
          <AppLink key={id} to={paths[0]} go={go} onClick={() => setOpen(false)}>
            {label}
          </AppLink>
        ))}
        <AppLink to="/emergency" go={go} onClick={() => setOpen(false)}>Emergency assistance</AppLink>
        <AppLink to={user ? '/dashboard' : '/login'} go={go} onClick={() => setOpen(false)}>{user ? 'Dashboard' : 'Login'}</AppLink>
        {user && <button className="btn btn-secondary" onClick={() => { logout(); setOpen(false); }}>Logout</button>}
        <AppLink to="/appointment" go={go} onClick={() => setOpen(false)}>
          Book Appointment →
        </AppLink>
      </div>
    </>
  );
}
