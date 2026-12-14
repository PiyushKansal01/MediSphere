import { useState } from 'react';
import { AppLink, Brand } from '../components/Navigation';
import ThemeToggle from '../components/ThemeToggle';
import { Select } from '../components/FormFields';
import Modal from '../common/modal';
import { appointmentDepartments, appointmentDoctors, timeSlots } from '../data/siteData';
import { useDispatch } from 'react-redux';
import { appointmentAdded } from '../features/appointments/appointmentsSlice';
import { useApp } from '../context/AppContext';

const toLocalDateString = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const validate = values => {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email, for example abc@example.com.';
  }

  const digits = values.phone.replace(/\D/g, '');

  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (digits.length !== 10 && !(digits.length === 12 && digits.startsWith('91'))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (or include +91).';
  }

  if (!values.date) errors.date = 'Please choose an appointment date.';
  else if (values.date < toLocalDateString(new Date())) errors.date = 'Appointment date cannot be in the past.';

  if (!values.timeSlot) errors.timeSlot = 'Please select a time slot.';
  return errors;
};

export default function Appointment({ go }) {
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);
  const today = toLocalDateString(new Date());
  const dispatch = useDispatch();
  const { preferredDepartment, setPreferredDepartment, notify } = useApp();

  const submit = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(['fullName', 'email', 'phone', 'department', 'doctor', 'date', 'timeSlot'].map(key => [key, String(data.get(key) || '')]));
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstInvalid = event.currentTarget.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    const appointment = {
      id: `MS-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      department: values.department || 'General Medicine',
      doctor: values.doctor || 'Any Available',
      date: values.date,
      timeSlot: values.timeSlot,
      submittedAt: new Date().toLocaleString(),
    };
    dispatch(appointmentAdded(appointment));
    setPreferredDepartment(appointment.department);
    notify(`Appointment saved for ${appointment.fullName}`);
    setBooking(appointment);
    event.currentTarget.reset();
  };

  const fieldProps = name => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: () => setErrors(previous => previous[name] ? { ...previous, [name]: '' } : previous),
  });

  return (
    <>
      <header><div className="container standalone-header"><Brand go={go} /><ThemeToggle /></div></header>
      <main className="form-container">
        <div className="form-header">
          <h2>Book Patient Appointment</h2>
          <p>Fill out the information below to schedule a consultation. Fields marked * are required.</p>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input {...fieldProps('fullName')} id="fullName" name="fullName" className="form-control" placeholder="e.g. Rahul Sharma" autoComplete="name" />
            {errors.fullName && <small className="field-error" id="fullName-error">{errors.fullName}</small>}
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input {...fieldProps('email')} type="email" id="email" name="email" className="form-control" placeholder="abc@example.com" autoComplete="email" />
              {errors.email && <small className="field-error" id="email-error">{errors.email}</small>}
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input {...fieldProps('phone')} type="tel" id="phone" name="phone" className="form-control" placeholder="98765 43210" autoComplete="tel" inputMode="tel" />
              {errors.phone && <small className="field-error" id="phone-error">{errors.phone}</small>}
            </div>
          </div>
          <div className="form-grid">
            <div className="form-group"><label htmlFor="department">Department</label><select id="department" name="department" className="form-control" value={preferredDepartment} onChange={event => setPreferredDepartment(event.target.value)}>{appointmentDepartments.map(option => <option key={option} value={option}>{option}</option>)}</select></div>
            <Select label="Doctor" name="doctor" options={appointmentDoctors} />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="date">Preferred Date *</label>
              <input {...fieldProps('date')} type="date" min={today} id="date" name="date" className="form-control" />
              {errors.date && <small className="field-error" id="date-error">{errors.date}</small>}
            </div>
            <div className="form-group">
              <label htmlFor="timeSlot">Preferred Time *</label>
              <select {...fieldProps('timeSlot')} id="timeSlot" name="timeSlot" className="form-control" defaultValue="">
                <option value="">Select a time slot</option>
                {timeSlots.map(slot => <option key={slot} value={slot}>{slot}</option>)}
              </select>
              {errors.timeSlot && <small className="field-error" id="timeSlot-error">{errors.timeSlot}</small>}
            </div>
          </div>
          <div className="form-actions">
            <AppLink to="/patient-records" go={go} className="btn btn-secondary">Cancel</AppLink>
            <button type="submit" className="btn btn-primary">Submit Appointment</button>
          </div>
        </form>
      </main>
      {booking && <Modal title="Appointment booked successfully" onClose={() => setBooking(null)} tone="success"
        actions={<><button className="btn btn-secondary" onClick={() => setBooking(null)}>Book another</button><button className="btn btn-primary" onClick={() => go('/patient-records')}>View patient records</button></>}>
        <p>Your appointment request has been saved in this browser.</p>
        <div className="booking-summary">
          <p><strong>Patient:</strong> {booking.fullName}</p>
          <p><strong>Doctor:</strong> {booking.doctor}</p>
          <p><strong>Date & time:</strong> {booking.date} · {booking.timeSlot}</p>
        </div>
      </Modal>}
    </>
  );
}
