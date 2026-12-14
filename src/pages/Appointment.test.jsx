import React from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import appointmentsReducer from '../features/appointments/appointmentsSlice';
import Appointment from './Appointment';

function renderAppointment() {
  const store = configureStore({ reducer: { appointments: appointmentsReducer }, preloadedState: { appointments: { items: [] } } });
  render(<Provider store={store}><AppProvider><Appointment go={vi.fn()} /></AppProvider></Provider>);
  return store;
}

describe('Appointment page', () => {
  it('shows errors when required fields are empty', () => {
    const store = renderAppointment();
    fireEvent.click(screen.getByRole('button', { name: /submit appointment/i }));
    expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please choose an appointment date/i)).toBeInTheDocument();
    expect(store.getState().appointments.items).toHaveLength(0);
  });

  it('rejects an invalid email and phone number', () => {
    renderAppointment();
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'invalid' } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: /submit appointment/i }));
    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid 10-digit indian mobile/i)).toBeInTheDocument();
  });

  it('saves a valid appointment and shows confirmation', () => {
    const store = renderAppointment();
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Rahul Sharma' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'rahul@example.com' } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: '9876543210' } });
    fireEvent.change(screen.getByLabelText(/preferred date/i), { target: { value: '2099-01-01' } });
    fireEvent.change(screen.getByLabelText(/preferred time/i), { target: { value: '09:00 AM - 10:00 AM' } });
    fireEvent.click(screen.getByRole('button', { name: /submit appointment/i }));
    expect(within(screen.getByRole('dialog')).getByText(/appointment booked successfully/i)).toBeInTheDocument();
    expect(store.getState().appointments.items[0].fullName).toBe('Rahul Sharma');
  });
});
