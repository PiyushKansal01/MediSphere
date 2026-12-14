import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

it('redirects a visitor to the login page', async () => {
  sessionStorage.removeItem('medisphere-demo-session');
  render(<AuthProvider><MemoryRouter initialEntries={['/dashboard']}><Routes><Route path="/dashboard" element={<ProtectedRoute><p>Dashboard content</p></ProtectedRoute>} /><Route path="/login" element={<p>Sign in page</p>} /></Routes></MemoryRouter></AuthProvider>);
  expect(await screen.findByText('Sign in page')).toBeInTheDocument();
});
