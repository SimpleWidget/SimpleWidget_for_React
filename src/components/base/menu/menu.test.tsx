import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SMenu from './menu';
import SMenuItem from '../menu-item/menu-item';

describe('SMenu', () => {
  it('renders the mode as a class', () => {
    const { container } = render(
      <SMenu mode="horizontal">
        <SMenuItem index="1">One</SMenuItem>
      </SMenu>
    );

    expect(container.querySelector('.sw-menu')).toHaveClass('sw-menu--horizontal');
  });

  it('highlights the default active item', () => {
    render(
      <SMenu defaultActive="2">
        <SMenuItem index="1">One</SMenuItem>
        <SMenuItem index="2">Two</SMenuItem>
      </SMenu>
    );

    expect(screen.getByText('Two')).toHaveClass('sw-menu__item--active');
  });

  it('moves the highlight when an item is selected', async () => {
    const onSelect = vi.fn();
    render(
      <SMenu defaultActive="1" onSelect={onSelect}>
        <SMenuItem index="1">One</SMenuItem>
        <SMenuItem index="2">Two</SMenuItem>
      </SMenu>
    );

    await userEvent.click(screen.getByText('Two'));

    expect(onSelect).toHaveBeenCalledWith('2');
    expect(screen.getByText('Two')).toHaveClass('sw-menu__item--active');
    expect(screen.getByText('One')).not.toHaveClass('sw-menu__item--active');
  });

  it('does not select a disabled item', async () => {
    const onSelect = vi.fn();
    render(
      <SMenu onSelect={onSelect}>
        <SMenuItem index="1" disabled>
          One
        </SMenuItem>
      </SMenu>
    );

    await userEvent.click(screen.getByText('One'));
    expect(onSelect).not.toHaveBeenCalled();
  });
});
