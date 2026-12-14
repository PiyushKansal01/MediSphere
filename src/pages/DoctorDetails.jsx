import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { fetchDoctorById } from '../services/doctorApi';

export default function DoctorDetails() {
  const { doctorId } = useParams();
  const [state, setState] = useState({ loading: true, doctor: null, error: '' });
  useEffect(() => {
    const controller = new AbortController();
    fetchDoctorById(doctorId, controller.signal).then(doctor => setState({ loading: false, doctor, error: doctor ? '' : 'Doctor not found.' })).catch(error => {
      if (error.name !== 'AbortError') setState({ loading: false, doctor: null, error: 'Unable to load doctor details.' });
    });
    return () => controller.abort();
  }, [doctorId]);
  if (state.loading) return <section className="section"><div className="container"><p>Loading doctor details…</p></div></section>;
  if (state.error) return <section className="section"><div className="container"><h1>{state.error}</h1><Link to="/doctors" className="btn btn-primary">Back to doctors</Link></div></section>;
  const { doctor } = state;
  return <><PageHero title={doctor.name}>{doctor.specialty}</PageHero><section className="section"><div className="container doctor-detail"><img src={doctor.image} alt={`Sample portrait for ${doctor.name}`} /><div><span className="eyebrow"><span className="dot" /> Specialist profile</span><h2 className="section-title">{doctor.name}</h2><p className="text-dim">Sample profile and representative photo.</p><p className="text-dim"><strong>Department:</strong> {doctor.specialty}</p><p className="text-dim"><strong>Qualification:</strong> {doctor.degree}</p><Link to="/appointment" className="btn btn-primary">Book appointment</Link></div></div></section></>;
}
