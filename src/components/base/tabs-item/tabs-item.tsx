import React from 'react';
import { useTabsContext } from '../tabs/tabs-context';

export interface TabsItemProps {
  /** The text rendered inside the tab navigation. */
  label: string;
  /** Identifies the tab. Defaults to `0`. */
  name?: string | number;
  children?: React.ReactNode;
  /**
   * Internal: which part of the item should be rendered. `STabs` renders every
   * child twice — once inside the head (navigation) and once inside the body
   * (panel). Leave it unset when using `STabsItem` on its own.
   */
  render?: 'nav' | 'panel' | 'both';
}

/**
 * TabsItem — a single tab of a `STabs`.
 */
export const STabsItem: React.FC<TabsItemProps> = ({
  label,
  name = 0,
  children,
  render = 'both',
}) => {
  const { activeName, changeTab } = useTabsContext();
  const isActive = activeName === name;

  const navItem = (
    <div
      className={`sw-tabs__nav-item ${isActive ? 'sw-tabs__nav-item--active' : ''}`}
      role="tab"
      aria-selected={isActive}
      onClick={() => changeTab(name)}
    >
      {label}
    </div>
  );

  const panel = isActive ? (
    <div className="sw-tabs__panel sw-tabs__panel--active" role="tabpanel">
      {children}
    </div>
  ) : null;

  if (render === 'nav') return navItem;
  if (render === 'panel') return panel;
  return (
    <>
      {navItem}
      {panel}
    </>
  );
};

export default STabsItem;
