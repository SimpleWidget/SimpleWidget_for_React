import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SCheckbox from './checkbox';
import SCheckboxGroup from '../checkbox-group/checkbox-group';

describe('SCheckbox', () => {
  it('renders the checked state of a standalone checkbox', () => {
    render(<SCheckbox value onChange={() => {}}>Agree</SCheckbox>);

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
    expect(screen.getByText('Agree')).toBeInTheDocument();
  });

  it('fires onChange with the new state', async () => {
    const onChange = vi.fn();
    render(<SCheckbox value={false} onChange={onChange}>Agree</SCheckbox>);

    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('renders the label when there is no children', () => {
    render(<SCheckbox value={false} label="Label" onChange={() => {}} />);
    expect(screen.getByText('Label')).toBeInTheDocument();
  });
});

describe('SCheckboxGroup', () => {
  it('selects and unselects the options', async () => {
    const onChange = vi.fn();
    render(
      <SCheckboxGroup value={['a']} onChange={onChange}>
        <SCheckbox label="a">A</SCheckbox>
        <SCheckbox label="b">B</SCheckbox>
      </SCheckboxGroup>
    );

    const [first, second] = screen.getAllByRole('checkbox') as HTMLInputElement[];
    expect(first.checked).toBe(true);
    expect(second.checked).toBe(false);

    await userEvent.click(second);
    expect(onChange).toHaveBeenCalledWith(['a', 'b']);

    await userEvent.click(first);
    expect(onChange).toHaveBeenLastCalledWith(['b']);
  });

  it('syncs the value when the prop changes', () => {
    const { rerender } = render(
      <SCheckboxGroup value={['a']}>
        <SCheckbox label="a">A</SCheckbox>
      </SCheckboxGroup>
    );

    expect((screen.getByRole('checkbox') as HTMLInputElement).checked).toBe(true);

    rerender(
      <SCheckboxGroup value={[]}>
        <SCheckbox label="a">A</SCheckbox>
      </SCheckboxGroup>
    );

    expect((screen.getByRole('checkbox') as HTMLInputElement).checked).toBe(false);
  });

  it('disables every checkbox of the group', () => {
    render(
      <SCheckboxGroup value={[]} disabled>
        <SCheckbox label="a">A</SCheckbox>
      </SCheckboxGroup>
    );

    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});
