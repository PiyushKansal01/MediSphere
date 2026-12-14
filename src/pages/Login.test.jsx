import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { AuthProvider } from '../context/AuthContext';
import { AppProvider } from '../context/AppContext';
import Login from './Login';

afterEach(() => { sessionStorage.removeItem('medisphere-demo-session'); vi.unstubAllGlobals(); });

it('signs in to the demo without calling an authentication server', () => {
  sessionStorage.removeItem('medisphere-demo-session');
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  render(<AppProvider><AuthProvider><MemoryRouter initialEntries={['/login']}><Routes><Route path="/login" element={<Login />} /><Route path="/dashboard" element={<p>Demo dashboard</p>} /></Routes></MemoryRouter></AuthProvider></AppProvider>);
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'sample@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: /continue to demo/i }));
  expect(screen.getByText('Demo dashboard')).toBeInTheDocument();
  expect(JSON.parse(sessionStorage.getItem('medisphere-demo-session')).email).toBe('sample@example.com');
  expect(fetch).not.toHaveBeenCalled();
});

it('shows an error for an invalid email', () => {
  sessionStorage.removeItem('medisphere-demo-session');
  render(<AppProvider><AuthProvider><MemoryRouter><Login /></MemoryRouter></AuthProvider></AppProvider>);
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'invalid' } });
  fireEvent.click(screen.getByRole('button', { name: /continue to demo/i }));
  expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i);
});
