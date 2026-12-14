import { lazy, Suspense, useCallback, useEffect } from 'react';
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import '../styles/react.css';
import Navigation from '../components/Navigation';
import SiteFooter from '../components/Footer';
import ProtectedRoute from '../components/ProtectedRoute';
import { useApp } from '../context/AppContext';
import Home from '../pages/Home';
import About from '../pages/About';
import Doctors from '../pages/Doctors';
import Staff from '../components/staff&servises';
import Gallery from '../pages/Gallery';
import Contact from '../pages/Contact';
import Emergency from '../components/emergency';
import Appointment from '../pages/Appointment';
import Records from '../pages/Records';
import Registration from '../pages/Registration';
import Login from '../pages/Login';
import Dashboard, { DashboardHome, DashboardAppointments } from '../pages/Dashboard';
import Policy from '../pages/Policy';
import Pharmacy from '../pages/Pharmacy';

const DoctorDetails = lazy(() => import('../pages/DoctorDetails'));
const standalonePages = new Set(['/appointment', '/patient-records']);

function useGo() {
  const navigate = useNavigate();
  return useCallback(to => {
    navigate(to);
    window.scrollTo(0, 0);
  }, [navigate]);
}

function Layout() {
  const { pathname } = useLocation();
  const { toast, dismissToast } = useApp();
  const go = useGo();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  const standalone = standalonePages.has(pathname);

  return <>
    {!standalone && <Navigation go={go} active={pathname} />}
    <div className="aurora" />
    <Suspense fallback={<p className="container section">Loading page...</p>}>
      <Outlet />
    </Suspense>
    {!standalone && <SiteFooter go={go} />}
    {toast && <button className="app-toast" onClick={dismissToast} role="status">
      {toast.message} ×
    </button>}
  </>;
}

function WithGo({ component: Component }) {
  return <Component go={useGo()} />;
}

export default function App() {
  return <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<WithGo component={Home} />} />
        <Route path="about" element={<WithGo component={About} />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="doctors/:doctorId" element={<DoctorDetails />} />
        <Route path="pharmacy" element={<Pharmacy />} />
        <Route path="staff" element={<Staff />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="emergency" element={<Emergency />} />
        <Route path="appointment" element={<WithGo component={Appointment} />} />
        <Route path="patient-records" element={<WithGo component={Records} />} />
        <Route path="registration" element={<Registration />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
          <Route index element={<DashboardHome />} />
          <Route path="appointments" element={<DashboardAppointments />} />
        </Route>
        <Route path="privacy" element={<Policy terms={false} />} />
        <Route path="terms" element={<Policy terms />} />
        <Route path="*" element={<section className="section"><div className="container"><h1>Page not found</h1></div></section>} />
      </Route>
    </Routes>
  </BrowserRouter>;
}
