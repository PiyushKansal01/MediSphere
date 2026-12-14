import Emergency from './emergency';
import Staff from './staff&servises';
import About from '../pages/About';
import Appointment from '../pages/Appointment';
import Contact from '../pages/Contact';
import Doctors from '../pages/Doctors';
import Gallery from '../pages/Gallery';
import Home from '../pages/Home';
import Policy from '../pages/Policy';
import Records from '../pages/Records';
import Registration from '../pages/Registration';
import Pharmacy from '../pages/Pharmacy';

const routeDefinitions = [
  { id: 'home', paths: ['/', '/index.html'], label: 'Home', render: go => <Home go={go} /> },
  { id: 'about', paths: ['/about', '/about.html'], label: 'About', render: go => <About go={go} /> },
  { id: 'doctors', paths: ['/doctors', '/doctors.html'], label: 'Doctors', render: () => <Doctors /> },
  { id: 'pharmacy', paths: ['/pharmacy'], label: 'Pharmacy', render: () => <Pharmacy /> },
  { id: 'staff', paths: ['/staff', '/staff.html'], label: 'Staff & Services', render: () => <Staff /> },
  { id: 'gallery', paths: ['/gallery', '/gallery.html'], label: 'Gallery', render: () => <Gallery /> },
  { id: 'contact', paths: ['/contact', '/contact.html'], label: 'Contact', render: () => <Contact /> },
  { id: 'records', paths: ['/patient-records', '/patientRecord.html'], label: 'Record', layout: 'standalone', render: go => <Records go={go} /> },
  { id: 'appointment', paths: ['/appointment', '/appointment.html'], layout: 'standalone', render: go => <Appointment go={go} /> },
  { id: 'registration', paths: ['/registration', '/registration.html'], render: () => <Registration /> },
  { id: 'emergency', paths: ['/emergency'], render: () => <Emergency /> },
  { id: 'privacy', paths: ['/privacy', '/privacy.html'], render: () => <Policy terms={false} /> },
  { id: 'terms', paths: ['/terms', '/terms.html'], render: () => <Policy terms /> },
];

export const routes = Object.fromEntries(
  routeDefinitions.flatMap(route => route.paths.map(path => [path, route]))
);

export const navbarRoutes = routeDefinitions.filter(route => route.label);

export const getRoute = pathname => routes[pathname] || routes['/'];
