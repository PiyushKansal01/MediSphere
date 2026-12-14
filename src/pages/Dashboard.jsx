import { Link, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { selectAppointments } from '../features/appointments/appointmentsSlice';

export function DashboardHome() {
  const { user } = useAuth();
  const appointments = useSelector(selectAppointments);

  return <section className="section">
    <div className="container">
      <span className="eyebrow"><span className="dot" /> {user.role} portal</span>
      <h1 className="section-title">Welcome, {user.name}</h1>
      <div className="dashboard-stats">
        <div className="card"><strong>{appointments.length}</strong><span>Saved appointments</span></div>
        <div className="card"><strong>{user.role === 'admin' ? 'Admin' : 'Patient'}</strong><span>Account type</span></div>
        <div className="card"><strong>Active</strong><span>Portal status</span></div>
      </div>
      <div className="card" style={{ marginTop: 28 }}>
        <h3>Next step</h3>
        <p className="text-dim">Book a visit or review your saved appointments.</p>
        <Link className="btn btn-primary" to="/appointment">Book an appointment</Link>
      </div>
    </div>
  </section>;
}

export function DashboardAppointments() {
  const appointments = useSelector(selectAppointments);

  return <section className="section">
    <div className="container">
      <h1 className="section-title">Saved appointments</h1>
      {appointments.length ? <div className="dashboard-list">
        {appointments.map(appointment => <article className="card" key={appointment.id}>
          <h3>{appointment.fullName}</h3>
          <p className="text-dim">
            {appointment.department} · {appointment.doctor}<br />
            {appointment.date} · {appointment.timeSlot}
          </p>
        </article>)}
      </div> : <p className="text-dim">You don't have any saved appointments yet.</p>}
    </div>
  </section>;
}

export default function DashboardLayout() {
  const { pathname } = useLocation();

  return <>
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">Patient portal</span>
        <h1>My Dashboard</h1>
        <p>View your profile and saved appointments.</p>
        <nav className="dashboard-nav" aria-label="Dashboard">
          <Link className={pathname === '/dashboard' ? 'active' : ''} to="/dashboard">Overview</Link>
          <Link className={pathname.includes('/appointments') ? 'active' : ''} to="/dashboard/appointments">Appointments</Link>
        </nav>
      </div>
    </section>
    <Outlet />
  </>;
}
