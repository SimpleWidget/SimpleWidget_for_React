import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { createRef } from 'react';
import SCountDown, { type CountDownInstance } from './count-down';

describe('SCountDown', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('formats the remaining time', () => {
    render(<SCountDown time={3661000} autoStart={false} />);
    expect(screen.getByText('01:01:01')).toBeInTheDocument();
  });

  it('counts down and fires onFinish', async () => {
    const onFinish = vi.fn();
    const onChange = vi.fn();
    render(<SCountDown time={2000} onFinish={onFinish} onChange={onChange} />);

    await act(async () => {
      vi.advanceTimersByTime(2000);
    });

    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByText('00:00:00')).toBeInTheDocument();
  });

  it('exposes start, stop and reset through a ref', async () => {
    const ref = createRef<CountDownInstance>();
    render(<SCountDown ref={ref} time={5000} autoStart={false} />);

    expect(screen.getByText('00:00:05')).toBeInTheDocument();

    await act(async () => {
      ref.current?.start();
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText('00:00:04')).toBeInTheDocument();

    await act(async () => {
      ref.current?.stop();
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('00:00:04')).toBeInTheDocument();

    await act(async () => {
      ref.current?.reset();
    });
    expect(screen.getByText('00:00:05')).toBeInTheDocument();
  });
});
