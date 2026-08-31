import React from 'react';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '@theme/ThemeContext';
import { StatisticCard } from '@components/StatisticCard';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider initialMode="light">{ui}</ThemeProvider>);

describe('StatisticCard', () => {
  it('renders title', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Total Applications" value={42} />,
    );
    expect(getByText('Total Applications')).toBeTruthy();
  });

  it('renders numeric value', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Interviews" value={12} />,
    );
    expect(getByText('12')).toBeTruthy();
  });

  it('renders string value', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Conversion Rate" value="25%" />,
    );
    expect(getByText('25%')).toBeTruthy();
  });

  it('renders zero value', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Offers" value={0} />,
    );
    expect(getByText('0')).toBeTruthy();
  });

  it('renders title and value together', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Active Applications" value={15} />,
    );
    expect(getByText('Active Applications')).toBeTruthy();
    expect(getByText('15')).toBeTruthy();
  });

  it('renders icon when provided', () => {
    const { getByTestId } = renderWithTheme(
      <StatisticCard title="Tasks" value={8} icon="check-circle" />,
    );
    expect(getByTestId('icon-check-circle')).toBeTruthy();
  });

  it('renders without icon when not provided', () => {
    const { queryByTestId } = renderWithTheme(
      <StatisticCard title="Simple" value={5} />,
    );
    expect(queryByTestId(/icon-/)).toBeNull();
  });

  it('renders upward trend indicator', () => {
    const { getByText, getByTestId } = renderWithTheme(
      <StatisticCard
        title="Applications"
        value={20}
        trend={{ value: 15, direction: 'up' }}
      />,
    );
    expect(getByText('+15%')).toBeTruthy();
    expect(getByTestId('icon-trending-up')).toBeTruthy();
  });

  it('renders downward trend indicator', () => {
    const { getByText, getByTestId } = renderWithTheme(
      <StatisticCard
        title="Rejections"
        value={3}
        trend={{ value: 10, direction: 'down' }}
      />,
    );
    expect(getByText('-10%')).toBeTruthy();
    expect(getByTestId('icon-trending-down')).toBeTruthy();
  });

  it('does not render trend when not provided', () => {
    const { queryByText } = renderWithTheme(
      <StatisticCard title="Static" value={10} />,
    );
    expect(queryByText(/\+\d+%/)).toBeNull();
    expect(queryByText(/-\d+%/)).toBeNull();
  });

  it('renders with custom color', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Colored" value={7} color="#10B981" />,
    );
    expect(getByText('Colored')).toBeTruthy();
  });

  it('renders with all props', () => {
    const { getByText, getByTestId } = renderWithTheme(
      <StatisticCard
        title="Complete Card"
        value={100}
        icon="star"
        color="#F59E0B"
        trend={{ value: 25, direction: 'up' }}
      />,
    );
    expect(getByText('Complete Card')).toBeTruthy();
    expect(getByText('100')).toBeTruthy();
    expect(getByTestId('icon-star')).toBeTruthy();
    expect(getByText('+25%')).toBeTruthy();
  });

  it('renders large values', () => {
    const { getByText } = renderWithTheme(
      <StatisticCard title="Revenue" value={1234567} />,
    );
    expect(getByText('1234567')).toBeTruthy();
  });

  it('renders without crashing for minimal props', () => {
    const { unmount } = renderWithTheme(
      <StatisticCard title="Minimal" value="-" />,
    );
    unmount();
  });
});
