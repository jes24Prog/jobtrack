import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ThemeProvider } from '@theme/ThemeContext';
import { EmptyState } from '@components/EmptyState';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider initialMode="light">{ui}</ThemeProvider>);

describe('EmptyState', () => {
  it('renders title', () => {
    const { getByText } = renderWithTheme(
      <EmptyState title="No Applications" message="Start tracking your applications" />,
    );
    expect(getByText('No Applications')).toBeTruthy();
  });

  it('renders message', () => {
    const { getByText } = renderWithTheme(
      <EmptyState title="No Applications" message="Start tracking your applications" />,
    );
    expect(getByText('Start tracking your applications')).toBeTruthy();
  });

  it('renders title and message together', () => {
    const { getByText } = renderWithTheme(
      <EmptyState title="No Interviews" message="Schedule your first interview" />,
    );
    expect(getByText('No Interviews')).toBeTruthy();
    expect(getByText('Schedule your first interview')).toBeTruthy();
  });

  it('calls action when button is pressed', () => {
    const onAction = jest.fn();
    const { getByText } = renderWithTheme(
      <EmptyState
        title="No Tasks"
        message="Create a task to get started"
        actionTitle="Add Task"
        onAction={onAction}
      />,
    );
    fireEvent.press(getByText('Add Task'));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('does not render action button when actionTitle is not provided', () => {
    const { queryByText } = renderWithTheme(
      <EmptyState title="Empty" message="Nothing here" />,
    );
    expect(queryByText('Add')).toBeNull();
  });

  it('does not render action button when onAction is not provided', () => {
    const { queryByText } = renderWithTheme(
      <EmptyState title="Empty" message="Nothing here" actionTitle="Action" />,
    );
    expect(queryByText('Action')).toBeNull();
  });

  it('renders without crashing when all props are provided', () => {
    const { getByText } = renderWithTheme(
      <EmptyState
        title="All Done"
        message="No more items"
        icon="check-circle"
        actionTitle="Done"
        onAction={() => {}}
      />,
    );
    expect(getByText('All Done')).toBeTruthy();
    expect(getByText('No more items')).toBeTruthy();
  });

  it('renders with custom icon', () => {
    const { getByText } = renderWithTheme(
      <EmptyState
        title="No Results"
        message="Try a different search"
        icon="magnify"
      />,
    );
    expect(getByText('No Results')).toBeTruthy();
  });

  it('calls action multiple times on repeated presses', () => {
    const onAction = jest.fn();
    const { getByText } = renderWithTheme(
      <EmptyState
        title="Empty"
        message="Add something"
        actionTitle="Create"
        onAction={onAction}
      />,
    );
    fireEvent.press(getByText('Create'));
    fireEvent.press(getByText('Create'));
    expect(onAction).toHaveBeenCalledTimes(2);
  });
});
