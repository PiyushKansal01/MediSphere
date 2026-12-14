import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { fetchDoctors } from '../services/doctorApi';

const PAGE_SIZE = 4;

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  useEffect(() => {
    const controller = new AbortController();
    fetchDoctors(controller.signal).then(data => { setDoctors(data); setLoading(false); }).catch(err => { if (err.name !== 'AbortError') { setError('Unable to load doctors. Please try again.'); setLoading(false); } });
    return () => controller.abort();
  }, []);
  const totalPages = Math.ceil(doctors.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  return (
    <>
      <PageHero title="Meet our specialist">
        A team of physicians, surgeons, and carers — each chosen not just for their expertise, but for their conviction that medicine is a service.
      </PageHero>
      <section className="section-sm">
        <div className="container">
          <p className="text-dim">Demo directory: profiles, specialties and representative photos are sample data.</p>
          {loading && <p role="status">Loading doctors...</p>}
          {error && <p role="alert">{error}</p>}
          {!loading && !error && doctors.length === 0 && <p>No doctors found.</p>}
          <div className="doctor-grid">
            {doctors.slice(start, start + PAGE_SIZE).map(({ id, specialty, name, degree, image }) => (
              <div className="doctor-card" key={id}>
                <div className="doctor-img"><img src={image} alt={`Sample portrait for ${name}`} loading="lazy" /></div>
                <div className="doctor-info">
                  <span className="specialty">{specialty}</span>
                  <h4>{name}</h4>
                  <div className="degree">{degree}</div>
                  <Link to={`/doctors/${id}`}>View profile</Link>
                </div>
              </div>
            ))}
          </div>
          {!loading && !error && totalPages > 1 && <nav className="staff-pagination" aria-label="Doctor pages">
            <button type="button" className="btn btn-secondary" onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
            {Array.from({ length: totalPages }, (_, index) => <button type="button" key={index + 1} className={`pill-btn ${page === index + 1 ? 'active' : ''}`} aria-label={`Page ${index + 1}`} aria-current={page === index + 1 ? 'page' : undefined} onClick={() => setPage(index + 1)}>{index + 1}</button>)}
            <button type="button" className="btn btn-secondary" onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
          </nav>}
        </div>
      </section>
    </>
  );
}
