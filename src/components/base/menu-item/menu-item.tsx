import React from 'react';
import { useMenuContext } from '../menu/menu-context';

export interface MenuItemProps {
  index?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

/**
 * MenuItem — a single entry of a `SMenu`.
 */
export const SMenuItem: React.FC<MenuItemProps> = ({
  index = '',
  disabled = false,
  children,
}) => {
  const { mode, activeIndex, handleSelect } = useMenuContext();

  const isActive = activeIndex === index;

  const handleClick = () => {
    if (!disabled && index) {
      handleSelect(index);
    }
  };

  const classNames = [
    'sw-menu__item',
    `sw-menu__item--${mode}`,
    isActive ? 'sw-menu__item--active' : '',
    disabled ? 'sw-menu__item--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classNames}
      role="menuitem"
      aria-disabled={disabled}
      aria-selected={isActive}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {children}
    </div>
  );
};

export default SMenuItem;
