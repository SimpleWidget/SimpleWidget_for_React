import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SButton from './button';

describe('SButton', () => {
  it('renders the type and the size as classes', () => {
    render(
      <SButton type="primary" size="large">
        Confirm
      </SButton>
    );

    const button = screen.getByRole('button', { name: 'Confirm' });
    expect(button).toHaveClass('sw-button');
    expect(button).toHaveClass('sw-button-primary');
    expect(button).toHaveClass('sw-button-large');
  });

  it('calls onClick', async () => {
    const onClick = vi.fn();
    render(<SButton onClick={onClick}>Click</SButton>);

    await userEvent.click(screen.getByRole('button', { name: 'Click' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders the loading spinner and disables the button', () => {
    render(<SButton loading>Loading</SButton>);

    const button = screen.getByRole('button', { name: 'Loading' });
    expect(button).toHaveClass('sw-button-loading');
    expect(button).toBeDisabled();
    expect(button.querySelector('.sw-button__loading')).toBeInTheDocument();
  });

  it('is disabled when the disabled prop is set', () => {
    render(<SButton disabled>Disabled</SButton>);
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  });
});
