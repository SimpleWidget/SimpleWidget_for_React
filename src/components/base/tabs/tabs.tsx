import React, { useState } from 'react';
import { TabsContext } from './tabs-context';
import STabsItem from '../tabs-item/tabs-item';
import '../../../theme/tabs.scss';

export { TabsContext };
export type { TabsContextType } from './tabs-context';

export interface TabsProps {
  /** The name of the active tab. */
  value?: string | number;
  /** Alias of `value`, for parity with the Vue implementation. */
  modelValue?: string | number;
  children?: React.ReactNode;
  onChange?: (name: string | number) => void;
}

/**
 * Tabs — renders the navigation of every `STabsItem` child inside
 * `.sw-tabs__head` and the content of the active one inside `.sw-tabs__body`.
 */
export const STabs: React.FC<TabsProps> = ({
  value,
  modelValue,
  children,
  onChange,
}) => {
  const controlled = value ?? modelValue ?? 0;
  const [activeName, setActiveName] = useState<string | number>(controlled);
  const [syncedValue, setSyncedValue] = useState<string | number>(controlled);

  // Follow the `value` prop when it changes.
  if (controlled !== syncedValue) {
    setSyncedValue(controlled);
    setActiveName(controlled);
  }

  const changeTab = (name: string | number) => {
    setActiveName(name);
    onChange?.(name);
  };

  const items = React.Children.toArray(children).filter(React.isValidElement);

  const clone = (child: React.ReactNode, render: 'nav' | 'panel') => {
    if (!React.isValidElement(child)) return null;
    return React.cloneElement(child as React.ReactElement<{ render?: string }>, {
      render,
    });
  };

  return (
    <TabsContext.Provider value={{ activeName, changeTab }}>
      <div className="sw-tabs">
        <div className="sw-tabs__head" role="tablist">
          <div className="sw-tabs__navs">
            {items.map((item, index) => (
              <React.Fragment key={index}>{clone(item, 'nav')}</React.Fragment>
            ))}
          </div>
        </div>
        <div className="sw-tabs__body">
          {items.map((item, index) => (
            <React.Fragment key={index}>{clone(item, 'panel')}</React.Fragment>
          ))}
        </div>
      </div>
    </TabsContext.Provider>
  );
};

export { STabsItem };
export default STabs;
