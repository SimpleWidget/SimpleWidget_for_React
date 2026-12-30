import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SDatePicker from './date-picker';

describe('SDatePicker', () => {
  it('renders the value in the input', () => {
    render(<SDatePicker value="2024-5-1" />);

    const input = document.querySelector('.sw-input__inner') as HTMLInputElement;
    expect(input.value).toBe('2024-5-1');
  });

  it('opens the calendar', async () => {
    render(<SDatePicker value="" />);

    await userEvent.click(document.querySelector('.sw-date-picker__input')!);
    expect(document.querySelector('.sw-date-picker__calendar')).toBeInTheDocument();
  });

  it('picks a day and closes the calendar', async () => {
    const onChange = vi.fn();
    render(<SDatePicker value="" onChange={onChange} />);

    await userEvent.click(document.querySelector('.sw-date-picker__input')!);

    const day = document.querySelectorAll('.sw-date-picker__day')[10] as HTMLElement;
    const label = day.textContent as string;
    await userEvent.click(day);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toContain(label);
    expect(document.querySelector('.sw-date-picker__calendar')).toBeNull();
  });

  it('syncs the value when the prop changes', () => {
    const { rerender } = render(<SDatePicker value="2024-5-1" />);

    rerender(<SDatePicker value="2025-6-2" />);

    const input = document.querySelector('.sw-input__inner') as HTMLInputElement;
    expect(input.value).toBe('2025-6-2');
  });
});
