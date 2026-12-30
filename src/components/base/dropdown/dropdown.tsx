import React, { useState, type ReactNode } from 'react';
import { DropdownContext } from './dropdown-context';
import '../../../theme/dropdown.scss';

export { DropdownContext };
export type { DropdownContextType } from './dropdown-context';

export interface DropdownProps {
  /** How the dropdown is opened. */
  trigger?: 'hover' | 'click';
  /**
   * The trigger content. When omitted, the first child is used as the trigger
   * and every remaining child is rendered inside the menu.
   */
  triggerContent?: ReactNode;
  /**
   * The dropdown content. It may also be a render function receiving a
   * `close` callback (the React equivalent of Vue3's scoped slot).
   */
  children?: ReactNode | ((close: () => void) => ReactNode);
}

/**
 * Flattens fragments so that `children[0]` / `children.slice(1)` keeps working
 * when the consumer wraps the trigger / menu in a `<>...</>`.
 */
const flattenChildren = (children: ReactNode): ReactNode[] => {
  const result: ReactNode[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.type === React.Fragment) {
      result.push(
        ...flattenChildren((child.props as { children?: ReactNode }).children)
      );
    } else {
      result.push(child);
    }
  });
  return result;
};

/**
 * Dropdown — shows a menu on hover or click.
 */
export const SDropdown: React.FC<DropdownProps> = ({
  trigger = 'hover',
  triggerContent,
  children,
}) => {
  const [isShow, setIsShow] = useState(false);

  const close = () => setIsShow(false);

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      setIsShow(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'hover') {
      setIsShow(false);
    }
  };

  const handleClick = () => {
    if (trigger === 'click') {
      setIsShow(!isShow);
    }
  };

  const isRenderProp = typeof children === 'function';
  const childList = isRenderProp ? [] : flattenChildren(children);
  const triggerNode = triggerContent ?? childList[0];
  const menuNodes = triggerContent ? childList : childList.slice(1);

  return (
    <DropdownContext.Provider value={{ isShow, setIsShow, close }}>
      <div
        className={`sw-dropdown ${isShow ? 'sw-dropdown--show' : ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="sw-dropdown__trigger" onClick={handleClick}>
          {triggerNode}
        </div>
        <div className={`sw-dropdown__menu ${isShow ? 'sw-dropdown__menu--show' : ''}`}>
          {isRenderProp ? children(close) : menuNodes}
        </div>
      </div>
    </DropdownContext.Provider>
  );
};

export default SDropdown;
