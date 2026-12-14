import { createSlice } from '@reduxjs/toolkit';

const loadAppointments = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('mediSpherePatients') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState: { items: loadAppointments() },
  reducers: {
    appointmentAdded: (state, action) => { state.items.push(action.payload); },
    appointmentRemoved: (state, action) => { state.items = state.items.filter(item => item.id !== action.payload); },
    appointmentUpdated: (state, action) => {
      const appointment = state.items.find(item => item.id === action.payload.id);
      if (appointment) Object.assign(appointment, action.payload);
    },
    appointmentsCleared: state => { state.items = []; },
  },
});

export const { appointmentAdded, appointmentRemoved, appointmentUpdated, appointmentsCleared } = appointmentsSlice.actions;
export const selectAppointments = state => state.appointments.items;
export default appointmentsSlice.reducer;
