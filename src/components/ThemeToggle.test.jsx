import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it } from 'vitest';
import ThemeToggle from './ThemeToggle';

beforeEach(() => { localStorage.removeItem('medisphere-theme'); delete document.documentElement.dataset.theme; });
afterEach(() => { localStorage.removeItem('medisphere-theme'); delete document.documentElement.dataset.theme; document.documentElement.style.colorScheme = ''; });

it('switches theme and remembers it after remounting', () => {
  const view = render(<ThemeToggle />);
  fireEvent.click(screen.getByRole('button', { name: /switch to dark mode/i }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('medisphere-theme')).toBe('dark');
  view.unmount();
  render(<ThemeToggle />);
  expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /switch to light mode/i }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});
