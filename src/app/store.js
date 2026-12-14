import { configureStore } from '@reduxjs/toolkit';
import appointmentsReducer from '../features/appointments/appointmentsSlice';
import pharmacyReducer from '../features/pharmacy/pharmacySlice';

const persistAppointments = store => next => action => {
  const result = next(action);
  if (action.type.startsWith('appointments/')) {
    localStorage.setItem('mediSpherePatients', JSON.stringify(store.getState().appointments.items));
  }
  return result;
};

export const store = configureStore({
  reducer: { appointments: appointmentsReducer, pharmacy: pharmacyReducer },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(persistAppointments),
});
