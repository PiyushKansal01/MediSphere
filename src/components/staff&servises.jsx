import { useEffect, useRef, useState, useMemo } from 'react';
import { initialStaffData, serviceCategories } from '../data/staffData';

const PAGE_SIZE = 3;

export default function Staff() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef(null);

  const filtered = useMemo(() => {
    return initialStaffData.filter(s => {
      const matchCat = category === 'all' || s.roleCategory === category;
      const term = search.toLowerCase();
      const matchSearch =
        !term ||
        s.name.toLowerCase().includes(term) ||
        s.roleTitle.toLowerCase().includes(term) ||
        s.assignedLocation.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });
  }, [category, search]);

  const visibleStaff = filtered.slice(0, visibleCount);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader || visibleCount >= filtered.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setVisibleCount(count => Math.min(count + PAGE_SIZE, filtered.length));
    }, { rootMargin: '200px' });
    observer.observe(loader);
    return () => observer.disconnect();
  }, [filtered.length, visibleCount]);

  const handleDummyCall = (name, action) => {
    alert(`${action} is a demo action. No message was sent to ${name}.`);
  };

  return (
    <div className="staff-page">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Hospital Support</span>
          <h1>Staff Directory & Assistance</h1>
          <p>Find nurses, housekeeping staff, orderlies, and doctors on duty.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="staff-filter-card">
            <input
              type="text"
              className="form-control"
              placeholder="Search staff by name, role, or floor..."
              value={search}
              onChange={e => { setSearch(e.target.value); setVisibleCount(PAGE_SIZE); }}
            />

            <div className="category-pills" style={{ marginTop: '14px' }}>
              {serviceCategories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  className={`pill-btn ${category === cat.id ? 'active' : ''}`}
                  onClick={() => { setCategory(cat.id); setVisibleCount(PAGE_SIZE); }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="filter-summary">
              {filtered.length ? `Showing ${visibleStaff.length} of ${filtered.length} staff members` : 'No staff members found.'}
            </div>
          </div>

          <div className="staff-grid">
            {visibleStaff.map(staff => (
              <div key={staff.id} className="staff-card">
                <div className="staff-card-header">
                  <img src={staff.avatar} alt={staff.name} className="staff-avatar" loading="lazy" />
                  <div className="staff-title-group">
                    <div className="staff-header-top">
                      <h4>{staff.name}</h4>
                      <span className={`status-tag status-${staff.status}`}>
                        {staff.status === 'available' ? 'Available' : 'On Duty'}
                      </span>
                    </div>
                    <span className="staff-role">{staff.roleTitle}</span>
                    <span className="staff-dept">{staff.assignedLocation}</span>
                  </div>
                </div>

                <div className="staff-actions" style={{ marginTop: '16px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleDummyCall(staff.name, 'Call')}
                  >
                    Call Staff
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleDummyCall(staff.name, 'Service request')}
                  >
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < filtered.length && <div ref={loaderRef} className="scroll-sentinel">
            <button type="button" className="btn btn-secondary" onClick={() => setVisibleCount(count => Math.min(count + PAGE_SIZE, filtered.length))}>Load more staff</button>
          </div>}
          {filtered.length > 0 && visibleCount >= filtered.length && <p className="end-of-list">All {filtered.length} staff members shown.</p>}
        </div>
      </section>
    </div>
  );
}
