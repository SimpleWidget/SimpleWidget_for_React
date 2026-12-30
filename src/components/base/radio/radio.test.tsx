import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SRadio from './radio';
import SRadioGroup from '../radio-group/radio-group';

describe('SRadio', () => {
  it('renders the checked state', () => {
    render(<SRadio value="a" label="a" onChange={() => {}}>A</SRadio>);

    expect((screen.getByRole('radio') as HTMLInputElement).checked).toBe(true);
  });

  it('fires onChange with the label', async () => {
    const onChange = vi.fn();
    render(
      <SRadio value="a" label="b" onChange={onChange}>
        B
      </SRadio>
    );

    await userEvent.click(screen.getByRole('radio'));
    expect(onChange).toHaveBeenCalledWith('b');
  });
});

describe('SRadioGroup', () => {
  it('selects an option', async () => {
    const onChange = vi.fn();
    render(
      <SRadioGroup value="1" onChange={onChange}>
        <SRadio label="1">One</SRadio>
        <SRadio label="2">Two</SRadio>
      </SRadioGroup>
    );

    const [first, second] = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(first.checked).toBe(true);
    expect(second.checked).toBe(false);

    await userEvent.click(second);
    expect(onChange).toHaveBeenCalledWith('2');
  });

  it('syncs the value when the prop changes', () => {
    const { rerender } = render(
      <SRadioGroup value="1">
        <SRadio label="1">One</SRadio>
        <SRadio label="2">Two</SRadio>
      </SRadioGroup>
    );

    expect((screen.getAllByRole('radio')[0] as HTMLInputElement).checked).toBe(true);

    rerender(
      <SRadioGroup value="2">
        <SRadio label="1">One</SRadio>
        <SRadio label="2">Two</SRadio>
      </SRadioGroup>
    );

    expect((screen.getAllByRole('radio')[1] as HTMLInputElement).checked).toBe(true);
  });

  it('disables every radio of the group', () => {
    render(
      <SRadioGroup value="1" disabled>
        <SRadio label="1">One</SRadio>
      </SRadioGroup>
    );

    expect(screen.getByRole('radio')).toBeDisabled();
  });
});
