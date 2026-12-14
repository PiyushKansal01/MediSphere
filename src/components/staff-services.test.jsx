import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Staff from './staff&servises';

describe('Staff and services page', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('shows the staff directory', () => {
    render(<Staff />);
    expect(screen.getByRole('heading', { name: /staff directory/i })).toBeInTheDocument();
    expect(screen.getByText('Marcus Vance')).toBeInTheDocument();
  });

  it('filters staff by a search term', () => {
    render(<Staff />);
    fireEvent.change(screen.getByPlaceholderText(/search staff/i), { target: { value: 'Elena Rostova' } });
    expect(screen.getByText('Nurse Elena Rostova')).toBeInTheDocument();
    expect(screen.queryByText('Marcus Vance')).not.toBeInTheDocument();
  });

  it('filters staff by service category', () => {
    render(<Staff />);
    fireEvent.click(screen.getByRole('button', { name: 'Personal Nurses' }));
    expect(screen.getByText('Nurse Elena Rostova')).toBeInTheDocument();
    expect(screen.queryByText('Marcus Vance')).not.toBeInTheDocument();
  });

  it('loads more staff on scroll and resets the list when searching', () => {
    let onIntersection;
    vi.stubGlobal('IntersectionObserver', class { constructor(callback) { onIntersection = callback; } observe() { } disconnect() { } });
    render(<Staff />);
    expect(screen.getAllByRole('button', { name: 'Call Staff' })).toHaveLength(3);
    act(() => onIntersection([{ isIntersecting: true }]));
    expect(screen.getAllByRole('button', { name: 'Call Staff' })).toHaveLength(6);
    fireEvent.change(screen.getByPlaceholderText(/search staff/i), { target: { value: 'Marcus Vance' } });
    expect(screen.getByText('Marcus Vance')).toBeInTheDocument();
    expect(screen.getByText(/showing 1 of 1/i)).toBeInTheDocument();
  });
});
