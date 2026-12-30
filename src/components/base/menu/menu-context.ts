import { createContext, useContext } from 'react';

export type MenuMode = 'horizontal' | 'vertical';

export interface MenuContextType {
  mode: MenuMode;
  activeIndex: string;
  handleSelect: (index: string) => void;
}

export const MenuContext = createContext<MenuContextType>({
  mode: 'vertical',
  activeIndex: '',
  handleSelect: () => {},
});

/**
 * Access the closest `SMenu` context. Returns the default context when used
 * outside of a menu.
 */
export const useMenuContext = () => useContext(MenuContext);
