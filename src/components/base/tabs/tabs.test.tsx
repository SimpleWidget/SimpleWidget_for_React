import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import STabs from './tabs';
import STabsItem from '../tabs-item/tabs-item';

describe('STabs', () => {
  it('renders a navigation item for every tab', () => {
    render(
      <STabs value="first">
        <STabsItem label="First" name="first">
          First panel
        </STabsItem>
        <STabsItem label="Second" name="second">
          Second panel
        </STabsItem>
      </STabs>
    );

    expect(screen.getByText('First')).toHaveClass('sw-tabs__nav-item');
    expect(screen.getByText('Second')).toHaveClass('sw-tabs__nav-item');
  });

  it('renders the content of the active tab inside the body', () => {
    render(
      <STabs value="first">
        <STabsItem label="First" name="first">
          First panel
        </STabsItem>
        <STabsItem label="Second" name="second">
          Second panel
        </STabsItem>
      </STabs>
    );

    const body = document.querySelector('.sw-tabs__body') as HTMLElement;
    expect(body).toBeInTheDocument();
    expect(body.textContent).toContain('First panel');
    expect(body.textContent).not.toContain('Second panel');
  });

  it('switches the panel when a navigation item is clicked', async () => {
    const onChange = vi.fn();
    render(
      <STabs value="first" onChange={onChange}>
        <STabsItem label="First" name="first">
          First panel
        </STabsItem>
        <STabsItem label="Second" name="second">
          Second panel
        </STabsItem>
      </STabs>
    );

    await userEvent.click(screen.getByText('Second'));

    expect(onChange).toHaveBeenCalledWith('second');
    const body = document.querySelector('.sw-tabs__body') as HTMLElement;
    expect(body.textContent).toContain('Second panel');
  });

  it('syncs the active tab when the value prop changes', () => {
    const { rerender } = render(
      <STabs value="first">
        <STabsItem label="First" name="first">
          First panel
        </STabsItem>
        <STabsItem label="Second" name="second">
          Second panel
        </STabsItem>
      </STabs>
    );

    expect(screen.getByText('First')).toHaveClass('sw-tabs__nav-item--active');

    rerender(
      <STabs value="second">
        <STabsItem label="First" name="first">
          First panel
        </STabsItem>
        <STabsItem label="Second" name="second">
          Second panel
        </STabsItem>
      </STabs>
    );

    expect(screen.getByText('Second')).toHaveClass('sw-tabs__nav-item--active');
  });
});
