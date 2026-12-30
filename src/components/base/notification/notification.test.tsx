import { describe, expect, it, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SNotification, { showNotification } from './notification';

describe('SNotification', () => {
  it('renders the title and the message', () => {
    render(<SNotification title="Title" message="Body" type="primary" />);

    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(document.querySelector('.sw-notification')).toHaveClass('sw-notification__primary');
  });

  it('does not interpolate the content as html', () => {
    render(<SNotification message={'<img src=x onerror="alert(1)">'} />);

    expect(document.querySelector('.sw-notification img')).toBeNull();
  });

  it('closes when the close icon is clicked', async () => {
    const onClose = vi.fn();
    render(<SNotification message="Body" close onClose={onClose} />);

    await userEvent.click(document.querySelector('.sw-notification__close')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('showNotification', () => {
  it('appends a notification to the document', async () => {
    showNotification({ title: 'Title', message: 'Body', duration: 0 });

    await act(async () => {});

    const container = document.querySelector('.sw-notification-container') as HTMLElement;
    expect(container).toBeInTheDocument();
    expect(container.textContent).toContain('Body');
  });
});
