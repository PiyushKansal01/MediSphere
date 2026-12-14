import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import Doctors from './Doctors';
import { fetchDoctors } from '../services/doctorApi';

vi.mock('../services/doctorApi', () => ({ fetchDoctors: vi.fn() }));

afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });

it('shows doctors on separate pages with previous and next controls', async () => {
  fetchDoctors.mockResolvedValue(Array.from({ length: 9 }, (_, i) => ({ id: i + 1, name: `Doctor ${i + 1}`, specialty: 'Care', degree: 'Consultant', image: `/image${i + 1}.jpg` })));
  render(<MemoryRouter><Doctors /></MemoryRouter>);
  expect(await screen.findByText('Doctor 1')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /sample portrait for doctor 1/i })).toHaveAttribute('src', '/image1.jpg');
  expect(screen.queryByText('Doctor 5')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Next' }));
  expect(screen.getByText('Doctor 5')).toBeInTheDocument();
  expect(screen.queryByText('Doctor 1')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Page 3' }));
  expect(screen.getByText('Doctor 9')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
});
