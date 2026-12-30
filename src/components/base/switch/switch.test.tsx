import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SSwitch from './switch';

describe('SSwitch', () => {
  it('renders the checked state', () => {
    render(<SSwitch checked onChange={() => {}} />);

    const switchElement = screen.getByRole('switch');
    expect(switchElement).toHaveClass('sw-switch--checked');
    expect(switchElement).toHaveAttribute('aria-checked', 'true');
  });

  it('fires onChange with the new state', async () => {
    const onChange = vi.fn();
    render(<SSwitch checked={false} onChange={onChange} />);

    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('does not fire onChange when it is disabled', async () => {
    const onChange = vi.fn();
    render(<SSwitch checked={false} disabled onChange={onChange} />);

    await userEvent.click(screen.getByRole('switch'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('applies the custom colours', () => {
    const { container } = render(
      <SSwitch checked activeColor="#52b35e" inactiveColor="#f0f0f0" onChange={() => {}} />
    );

    const element = container.querySelector('.sw-switch') as HTMLElement;
    expect(element.style.getPropertyValue('--sw-switch-active-color')).toBe('#52b35e');
  });
});
