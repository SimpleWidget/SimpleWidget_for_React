import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SMessage, { showMessage } from './message';

describe('SMessage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the message and the type class', () => {
    render(<SMessage message="Saved" type="success" />);

    const message = document.querySelector('.sw-message') as HTMLElement;
    expect(message).toHaveClass('sw-message__success');
    expect(screen.getByText('Saved')).toBeInTheDocument();
  });

  it('does not interpolate the content as html', () => {
    render(<SMessage message={'<img src=x onerror="alert(1)">'} />);

    expect(document.querySelector('.sw-message img')).toBeNull();
    expect(screen.getByText('<img src=x onerror="alert(1)">')).toBeInTheDocument();
  });

  it('hides the message once the duration elapsed', async () => {
    const onClose = vi.fn();
    render(<SMessage message="Saved" duration={1000} onClose={onClose} />);

    expect(screen.getByText('Saved')).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });

  it('is not reset by an unstable onClose identity', async () => {
    const onClose = vi.fn();
    const { rerender } = render(<SMessage message="Saved" duration={1000} onClose={() => onClose()} />);

    rerender(<SMessage message="Saved" duration={1000} onClose={() => onClose()} />);

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('pauses the timer while the pointer hovers the message', async () => {
    const onClose = vi.fn();
    render(<SMessage message="Saved" duration={1000} onClose={onClose} />);

    await act(async () => {
      vi.advanceTimersByTime(500);
    });

    await userEvent.hover(document.querySelector('.sw-message')!);

    await act(async () => {
      vi.advanceTimersByTime(2000);
    });
    expect(onClose).not.toHaveBeenCalled();

    await userEvent.unhover(document.querySelector('.sw-message')!);

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes when the close icon is clicked', async () => {
    const onClose = vi.fn();
    render(<SMessage message="Saved" close onClose={onClose} />);

    await userEvent.click(document.querySelector('.sw-message__close')!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('showMessage', () => {
  it('appends a message to the document and removes it afterwards', async () => {
    const destroy = showMessage({ message: 'Hello <b>world</b>', duration: 0 });

    await act(async () => {});

    const container = document.querySelector('.sw-message-container') as HTMLElement;
    expect(container).toBeInTheDocument();
    expect(container.querySelector('b')).toBeNull();
    expect(container.textContent).toContain('Hello <b>world</b>');

    await act(async () => {
      destroy();
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(document.querySelector('.sw-message-container')).toBeNull();
  });
});
