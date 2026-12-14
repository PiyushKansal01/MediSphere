import React from 'react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import appointmentsReducer from '../features/appointments/appointmentsSlice';
import Records from './Records';

const sampleRecords = [
  { id: '1', fullName: 'Rahul Sharma', email: 'rahul@example.com', phone: '9876543210', department: 'Cardiology', doctor: 'Dr. Rajesh Sharma', date: '2099-01-01', timeSlot: '09:00 AM - 10:00 AM' },
  { id: '2', fullName: 'Priya Singh', email: 'priya@example.com', phone: '9876543211', department: 'Neurology', doctor: 'Dr. Ananya Gupta', date: '2099-01-02', timeSlot: '10:00 AM - 11:00 AM' },
];

function renderRecords(records = sampleRecords) {
  const store = configureStore({ reducer: { appointments: appointmentsReducer }, preloadedState: { appointments: { items: records } } });
  render(<Provider store={store}><Records go={vi.fn()} /></Provider>);
  return store;
}

describe('Patient records page', () => {
  it('shows a message when there are no appointments', () => {
    renderRecords([]);
    expect(screen.getByText(/no patient records found/i)).toBeInTheDocument();
  });

  it('searches records by patient name', () => {
    renderRecords();
    fireEvent.change(screen.getByLabelText(/search records/i), { target: { value: 'Priya' } });
    expect(screen.getByText('Priya Singh')).toBeInTheDocument();
    expect(screen.queryByText('Rahul Sharma')).not.toBeInTheDocument();
  });

  it('deletes a record after confirmation', () => {
    const store = renderRecords();
    const row = screen.getByText('Rahul Sharma').closest('tr');
    fireEvent.click(within(row).getByRole('button', { name: 'Delete' }));
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete appointment' }));
    expect(screen.queryByText('Rahul Sharma')).not.toBeInTheDocument();
    expect(store.getState().appointments.items).toHaveLength(1);
  });
});
