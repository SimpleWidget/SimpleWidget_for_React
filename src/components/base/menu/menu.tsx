import React, { useState } from 'react';
import { MenuContext, type MenuMode } from './menu-context';
import SMenuItem from '../menu-item/menu-item';
import '../../../theme/menu.scss';

export { MenuContext };
export type { MenuContextType, MenuMode } from './menu-context';

export interface MenuProps {
  mode?: MenuMode;
  defaultActive?: string;
  onSelect?: (index: string) => void;
  children?: React.ReactNode;
}

/**
 * Menu — a vertical / horizontal list of `SMenuItem`s.
 *
 * The highlighted item follows the user's selection; `defaultActive` only
 * seeds the initial state (unlike Vue3, where the highlight is frozen).
 */
export const SMenu: React.FC<MenuProps> = ({
  mode = 'vertical',
  defaultActive = '',
  onSelect,
  children,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  const handleSelect = (index: string) => {
    setActiveIndex(index);
    onSelect?.(index);
  };

  return (
    <MenuContext.Provider value={{ mode, activeIndex, handleSelect }}>
      <div className={`sw-menu sw-menu--${mode}`} role="menu">
        {children}
      </div>
    </MenuContext.Provider>
  );
};

export { SMenuItem };
export default SMenu;
