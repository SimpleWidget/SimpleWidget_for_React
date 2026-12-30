import React from 'react';
import { useDropdownContext } from '../dropdown/dropdown-context';

export interface DropdownItemProps {
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

/**
 * DropdownItem — a single entry of a `SDropdown` menu. Clicking it closes the
 * parent dropdown.
 */
export const SDropdownItem: React.FC<DropdownItemProps> = ({
  disabled = false,
  onClick,
  children,
}) => {
  const { close } = useDropdownContext();

  const handleClick = () => {
    if (disabled) return;
    onClick?.();
    close();
  };

  return (
    <div
      className={`sw-dropdown__item ${disabled ? 'sw-dropdown__item--disabled' : ''}`}
      role="menuitem"
      aria-disabled={disabled}
      onClick={handleClick}
    >
      {children}
    </div>
  );
};

export default SDropdownItem;
