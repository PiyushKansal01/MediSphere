import { useState } from 'react';
import { AppLink, Brand } from '../components/Navigation';
import ThemeToggle from '../components/ThemeToggle';
import Modal from '../common/modal';
import { useDispatch, useSelector } from 'react-redux';
import { appointmentRemoved, appointmentUpdated, appointmentsCleared, selectAppointments } from '../features/appointments/appointmentsSlice';

export default function Records({ go }) {
  const records = useSelector(selectAppointments);
  const dispatch = useDispatch();
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  const remove = () => {
    dispatch(appointmentRemoved(modal?.record?.id));
    setModal(null);
  };
  const clear = () => {
    dispatch(appointmentsCleared());
    setModal(null);
  };
  const filteredRecords = records.filter(p => [p.fullName, p.email, p.phone, p.department, p.doctor, p.id]
    .some(value => String(value || '').toLowerCase().includes(search.toLowerCase())));

  return (
    <>
      <header><div className="container standalone-header"><Brand go={go} /><ThemeToggle /></div></header>
      <main className="records-container">
        <div className="records-header">
          <div><h2>Patient Appointment Records</h2><p>Records saved in this browser for your frontend demo.</p></div>
          <div className="records-header-actions">
            <AppLink to="/appointment" go={go} className="action-btn new-appointment">+ New Appointment</AppLink>
            <button className="action-btn btn-danger" onClick={() => setModal({ type: 'clear' })} disabled={!records.length}>Clear All Records</button>
          </div>
        </div>
        <div className="records-tools">
          <label htmlFor="record-search">Search records</label>
          <input id="record-search" className="form-control" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search name, email, doctor, ID..." />
          <span>{filteredRecords.length} of {records.length} records</span>
        </div>
        {editing && <form className="card" onSubmit={event => { event.preventDefault(); dispatch(appointmentUpdated(editing)); setEditing(null); }}>
          <h3>Edit appointment</h3><div className="form-grid"><div className="form-group"><label htmlFor="edit-date">Date</label><input id="edit-date" className="form-control" type="date" value={editing.date} min={new Date().toLocaleDateString('en-CA')} required onChange={event => setEditing({ ...editing, date: event.target.value })} /></div><div className="form-group"><label htmlFor="edit-time">Time</label><select id="edit-time" className="form-control" value={editing.timeSlot} required onChange={event => setEditing({ ...editing, timeSlot: event.target.value })}>{['09:00 AM - 10:00 AM','10:00 AM - 11:00 AM','11:00 AM - 12:00 PM','12:00 PM - 01:00 PM','02:00 PM - 03:00 PM','03:00 PM - 04:00 PM','04:00 PM - 05:00 PM'].map(slot => <option key={slot}>{slot}</option>)}</select></div></div><button className="btn btn-primary">Save changes</button> <button type="button" className="btn btn-secondary" onClick={() => setEditing(null)}>Cancel</button>
        </form>}
        <div className="table-wrapper">
          <table className="patient-table">
            <thead><tr>{['Name', 'Email', 'Phone', 'Department', 'Doctor', 'Appointment', 'Action'].map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {filteredRecords.length === 0 ? <tr><td colSpan="7" className="records-empty">{records.length ? 'No records match your search.' : 'No patient records found. Book an appointment to populate data.'}</td></tr> : filteredRecords.map(p => (
                <tr key={p.id || `${p.email}-${p.date}`}>
                  <td>{p.fullName}</td><td>{p.email}</td><td>{p.phone}</td><td>{p.department}</td><td>{p.doctor}</td>
                  <td>{p.date}<br /><small>{p.timeSlot || 'Time not selected'}</small></td>
                  <td><button className="btn-delete-row" onClick={() => setEditing(p)}>Edit</button> <button className="btn-delete-row" onClick={() => setModal({ type: 'delete', record: p })}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      {modal?.type === 'delete' && <Modal title="Delete this appointment?" tone="danger" onClose={() => setModal(null)} actions={<><button className="btn btn-secondary" onClick={() => setModal(null)}>Keep record</button><button className="btn btn-primary btn-modal-danger" onClick={remove}>Delete appointment</button></>}>
        <p>Are you sure you want to delete the appointment for <strong>{modal.record.fullName}</strong>? This action cannot be undone.</p>
      </Modal>}
      {modal?.type === 'clear' && <Modal title="Clear all patient records?" tone="danger" onClose={() => setModal(null)} actions={<><button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button><button className="btn btn-primary btn-modal-danger" onClick={clear}>Clear all records</button></>}>
        <p>This will permanently remove all {records.length} appointment record(s) saved in this browser. This action cannot be undone.</p>
      </Modal>}
    </>
  );
}
