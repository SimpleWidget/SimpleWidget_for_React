import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SBackTop from './back-top';

describe('SBackTop', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('is hidden until the page is scrolled', () => {
    const { container } = render(<SBackTop visibleHeight={100} />);
    expect(container.querySelector('.sw-back-top')).toBeNull();
  });

  it('becomes visible when the page is scrolled past the visible height', () => {
    const { container } = render(<SBackTop visibleHeight={100} />);

    Object.defineProperty(document.documentElement, 'scrollTop', {
      configurable: true,
      value: 300,
    });

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(container.querySelector('.sw-back-top')).toBeInTheDocument();
  });

  it('scrolls back to the top when it is clicked', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    const { container } = render(<SBackTop visibleHeight={100} top={50} />);

    Object.defineProperty(document.documentElement, 'scrollTop', {
      configurable: true,
      value: 300,
    });

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    await userEvent.click(container.querySelector('.sw-back-top')!);
    expect(scrollTo).toHaveBeenCalledWith({ top: 50, behavior: 'smooth' });
  });

  it('listens on the scroll container given by target', () => {
    const container = document.createElement('div');
    container.id = 'scroll-container';
    document.body.appendChild(container);

    const { container: rendered } = render(<SBackTop target="#scroll-container" />);

    Object.defineProperty(container, 'scrollTop', { configurable: true, value: 500 });
    Object.defineProperty(container, 'clientHeight', { configurable: true, value: 100 });
    Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 1000 });

    act(() => {
      container.dispatchEvent(new Event('scroll'));
    });

    expect(rendered.querySelector('.sw-back-top')).toBeInTheDocument();

    document.body.removeChild(container);
  });
});
