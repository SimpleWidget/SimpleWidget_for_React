import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SPagination from './pagination';

describe('SPagination', () => {
  it('renders one item per page', () => {
    render(<SPagination total={100} pageSize={10} />);

    const items = document.querySelectorAll('.sw-pagination__item');
    expect(items).toHaveLength(10);
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('highlights the current page', () => {
    render(<SPagination total={100} current={3} pageSize={10} />);

    expect(screen.getByText('3')).toHaveClass('sw-pagination__item--active');
  });

  it('changes the page', async () => {
    const onChange = vi.fn();
    render(<SPagination total={100} current={1} pageSize={10} onChange={onChange} />);

    await userEvent.click(screen.getByText('2'));
    expect(onChange).toHaveBeenCalledWith(2);
    expect(screen.getByText('2')).toHaveClass('sw-pagination__item--active');
  });

  it('disables the previous button on the first page', () => {
    render(<SPagination total={100} current={1} pageSize={10} />);

    expect(document.querySelectorAll('.sw-pagination__button')[0]).toBeDisabled();
  });

  it('ignores an invalid jump', async () => {
    const onChange = vi.fn();
    render(
      <SPagination total={100} current={1} pageSize={10} showJumpSearch onChange={onChange} />
    );

    const input = document.querySelector('.sw-pagination__jump') as HTMLInputElement;
    await userEvent.type(input, 'abc');
    await userEvent.type(input, '{Enter}');

    expect(onChange).not.toHaveBeenCalled();
    // The active page is still highlighted.
    expect(screen.getByText('1')).toHaveClass('sw-pagination__item--active');
  });

  it('jumps to a valid page', async () => {
    const onChange = vi.fn();
    render(
      <SPagination total={100} current={1} pageSize={10} showJumpSearch onChange={onChange} />
    );

    const input = document.querySelector('.sw-pagination__jump') as HTMLInputElement;
    await userEvent.type(input, '5');
    await userEvent.type(input, '{Enter}');

    expect(onChange).toHaveBeenCalledWith(5);
  });

  it('renders the page size selector', async () => {
    const onChange = vi.fn();
    const onPageSizeChange = vi.fn();
    render(
      <SPagination
        total={100}
        current={1}
        pageSize={10}
        pageSelect={[10, 20, 50]}
        onChange={onChange}
        onPageSizeChange={onPageSizeChange}
      />
    );

    const select = document.querySelector('.sw-pagination__size') as HTMLSelectElement;
    expect(select).toBeInTheDocument();

    await userEvent.selectOptions(select, '20');

    expect(onPageSizeChange).toHaveBeenCalledWith(20);
    expect(onChange).toHaveBeenCalledWith(1);
    // 100 records with a page size of 20 are five pages.
    expect(document.querySelectorAll('.sw-pagination__item')).toHaveLength(5);
  });
});
