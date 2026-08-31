import React from 'react';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '@theme/ThemeContext';
import { StatusBadge } from '@components/StatusBadge';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider initialMode="light">{ui}</ThemeProvider>);

describe('StatusBadge', () => {
  it('renders status text', () => {
    const { getByText } = renderWithTheme(
      <StatusBadge status="Applied" color="#4F46E5" />,
    );
    expect(getByText('Applied')).toBeTruthy();
  });

  it('has correct accessibility label', () => {
    const { getByLabelText } = renderWithTheme(
      <StatusBadge status="Interview" color="#10B981" />,
    );
    expect(getByLabelText('Status: Interview')).toBeTruthy();
  });

  it('renders different status texts', () => {
    const statuses = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];
    statuses.forEach((status) => {
      const { getByText, unmount } = renderWithTheme(
        <StatusBadge status={status} color="#4F46E5" />,
      );
      expect(getByText(status)).toBeTruthy();
      unmount();
    });
  });

  it('renders with small size by default', () => {
    const { getByText } = renderWithTheme(
      <StatusBadge status="Active" color="#10B981" />,
    );
    expect(getByText('Active')).toBeTruthy();
  });

  it('renders with small size explicitly', () => {
    const { getByText } = renderWithTheme(
      <StatusBadge status="Active" color="#10B981" size="sm" />,
    );
    expect(getByText('Active')).toBeTruthy();
  });

  it('renders with medium size', () => {
    const { getByText } = renderWithTheme(
      <StatusBadge status="Active" color="#10B981" size="md" />,
    );
    expect(getByText('Active')).toBeTruthy();
  });

  it('renders with different colors without crashing', () => {
    const colors = ['#4F46E5', '#10B981', '#EF4444', '#F59E0B', '#0EA5E9'];
    colors.forEach((color) => {
      const { unmount } = renderWithTheme(
        <StatusBadge status="Status" color={color} />,
      );
      unmount();
    });
  });

  it('renders long status text', () => {
    const { getByText } = renderWithTheme(
      <StatusBadge status="Pending Review" color="#4F46E5" />,
    );
    expect(getByText('Pending Review')).toBeTruthy();
  });

  it('renders empty status without crashing', () => {
    const { getByText } = renderWithTheme(
      <StatusBadge status="" color="#4F46E5" />,
    );
    expect(getByText('')).toBeTruthy();
  });
});
