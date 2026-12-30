import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SDropdown from './dropdown';
import SDropdownItem from '../dropdown-item/dropdown-item';

describe('SDropdown', () => {
  it('uses the first child as the trigger', () => {
    render(
      <SDropdown>
        <span>trigger</span>
        <SDropdownItem>item</SDropdownItem>
      </SDropdown>
    );

    expect(document.querySelector('.sw-dropdown__trigger')).toHaveTextContent('trigger');
  });

  it('uses the triggerContent prop as the trigger', () => {
    render(
      <SDropdown triggerContent={<span>trigger</span>}>
        <SDropdownItem>item</SDropdownItem>
      </SDropdown>
    );

    expect(document.querySelector('.sw-dropdown__trigger')).toHaveTextContent('trigger');
  });

  it('opens on hover', async () => {
    render(
      <SDropdown>
        <span>trigger</span>
        <SDropdownItem>item</SDropdownItem>
      </SDropdown>
    );

    expect(document.querySelector('.sw-dropdown')).not.toHaveClass('sw-dropdown--show');

    await userEvent.hover(document.querySelector('.sw-dropdown')!);
    expect(document.querySelector('.sw-dropdown')).toHaveClass('sw-dropdown--show');
  });

  it('opens on click when the trigger is click', async () => {
    render(
      <SDropdown trigger="click">
        <span>trigger</span>
        <SDropdownItem>item</SDropdownItem>
      </SDropdown>
    );

    await userEvent.click(document.querySelector('.sw-dropdown__trigger')!);
    expect(document.querySelector('.sw-dropdown')).toHaveClass('sw-dropdown--show');
  });

  it('closes the dropdown when an item is clicked', async () => {
    const onClick = vi.fn();
    render(
      <SDropdown trigger="click">
        <span>trigger</span>
        <SDropdownItem onClick={onClick}>item</SDropdownItem>
      </SDropdown>
    );

    await userEvent.click(document.querySelector('.sw-dropdown__trigger')!);
    await userEvent.click(screen.getByText('item'));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(document.querySelector('.sw-dropdown')).not.toHaveClass('sw-dropdown--show');
  });

  it('supports the close render prop', async () => {
    render(
      <SDropdown trigger="click">
        {close => (
          <button type="button" onClick={close}>
            close me
          </button>
        )}
      </SDropdown>
    );

    await userEvent.click(document.querySelector('.sw-dropdown__trigger')!);
    expect(document.querySelector('.sw-dropdown')).toHaveClass('sw-dropdown--show');

    await userEvent.click(screen.getByText('close me'));
    expect(document.querySelector('.sw-dropdown')).not.toHaveClass('sw-dropdown--show');
  });
});
