import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ThemeProvider } from '@theme/ThemeContext';
import { AppButton } from '@components/Button';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider initialMode="light">{ui}</ThemeProvider>);

describe('AppButton', () => {
  it('renders with title', () => {
    const { getByText } = renderWithTheme(
      <AppButton title="Submit" onPress={() => {}} />,
    );
    expect(getByText('Submit')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = renderWithTheme(
      <AppButton title="Submit" onPress={onPress} />,
    );
    fireEvent.press(getByText('Submit'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('calls onPress each time it is pressed', () => {
    const onPress = jest.fn();
    const { getByText } = renderWithTheme(
      <AppButton title="Click" onPress={onPress} />,
    );
    fireEvent.press(getByText('Click'));
    fireEvent.press(getByText('Click'));
    fireEvent.press(getByText('Click'));
    expect(onPress).toHaveBeenCalledTimes(3);
  });

  it('shows ActivityIndicator when loading', () => {
    const { queryByText, UNSAFE_getByType } = renderWithTheme(
      <AppButton title="Submit" onPress={() => {}} loading />,
    );
    expect(queryByText('Submit')).toBeNull();
    const ActivityIndicator = require('react-native').ActivityIndicator;
    expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const { getByRole } = renderWithTheme(
      <AppButton title="Submit" onPress={() => {}} disabled />,
    );
    const button = getByRole('button');
    expect(button.props.accessibilityState?.disabled).toBe(true);
  });

  it('is disabled when loading', () => {
    const { getByRole } = renderWithTheme(
      <AppButton title="Submit" onPress={() => {}} loading />,
    );
    const button = getByRole('button');
    expect(button.props.accessibilityState?.disabled).toBe(true);
  });

  it('has busy accessibility state when loading', () => {
    const { getByRole } = renderWithTheme(
      <AppButton title="Submit" onPress={() => {}} loading />,
    );
    const button = getByRole('button');
    expect(button.props.accessibilityState?.busy).toBe(true);
  });

  it('has correct accessibility label', () => {
    const { getByRole } = renderWithTheme(
      <AppButton title="Submit Application" onPress={() => {}} />,
    );
    expect(getByRole('button').props.accessibilityLabel).toBe('Submit Application');
  });

  it('renders primary variant by default', () => {
    const { getByText } = renderWithTheme(
      <AppButton title="Primary" onPress={() => {}} />,
    );
    expect(getByText('Primary')).toBeTruthy();
  });

  it('renders secondary variant without crashing', () => {
    const { unmount } = renderWithTheme(
      <AppButton title="Secondary" onPress={() => {}} variant="secondary" />,
    );
    unmount();
  });

  it('renders outline variant without crashing', () => {
    const { unmount } = renderWithTheme(
      <AppButton title="Outline" onPress={() => {}} variant="outline" />,
    );
    unmount();
  });

  it('renders text variant without crashing', () => {
    const { unmount } = renderWithTheme(
      <AppButton title="Text" onPress={() => {}} variant="text" />,
    );
    unmount();
  });

  it('renders danger variant without crashing', () => {
    const { unmount } = renderWithTheme(
      <AppButton title="Danger" onPress={() => {}} variant="danger" />,
    );
    unmount();
  });

  it('renders small size without crashing', () => {
    const { getByText } = renderWithTheme(
      <AppButton title="Small" onPress={() => {}} size="sm" />,
    );
    expect(getByText('Small')).toBeTruthy();
  });

  it('renders large size without crashing', () => {
    const { getByText } = renderWithTheme(
      <AppButton title="Large" onPress={() => {}} size="lg" />,
    );
    expect(getByText('Large')).toBeTruthy();
  });

  it('renders with full width', () => {
    const { getByText } = renderWithTheme(
      <AppButton title="Full" onPress={() => {}} fullWidth />,
    );
    expect(getByText('Full')).toBeTruthy();
  });
});
