import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SInfiniteScrolling from './infinite-scrolling';

describe('SInfiniteScrolling', () => {
  it('renders its children and the loading indicator', () => {
    render(
      <SInfiniteScrolling loading="Loading…">
        <span>row</span>
      </SInfiniteScrolling>
    );

    expect(screen.getByText('row')).toBeInTheDocument();
    expect(screen.getByText('Loading…')).toBeInTheDocument();
  });

  it('fires onLoadMore when the bottom is reached', () => {
    const onLoadMore = vi.fn();
    const { container } = render(
      <SInfiniteScrolling onLoadMore={onLoadMore}>
        <span>row</span>
      </SInfiniteScrolling>
    );

    const element = container.querySelector('.sw-infinite-scrolling') as HTMLElement;
    Object.defineProperty(element, 'scrollHeight', { configurable: true, value: 1000 });
    Object.defineProperty(element, 'clientHeight', { configurable: true, value: 500 });
    Object.defineProperty(element, 'scrollTop', { configurable: true, value: 450 });

    fireEvent.scroll(element);

    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('does not fire onLoadMore while the bottom is far away', () => {
    const onLoadMore = vi.fn();
    const { container } = render(
      <SInfiniteScrolling onLoadMore={onLoadMore}>
        <span>row</span>
      </SInfiniteScrolling>
    );

    const element = container.querySelector('.sw-infinite-scrolling') as HTMLElement;
    Object.defineProperty(element, 'scrollHeight', { configurable: true, value: 1000 });
    Object.defineProperty(element, 'clientHeight', { configurable: true, value: 500 });
    Object.defineProperty(element, 'scrollTop', { configurable: true, value: 0 });

    fireEvent.scroll(element);

    expect(onLoadMore).not.toHaveBeenCalled();
  });
});
