import React from 'react';
import '../../../theme/button.scss';

export interface ButtonProps {
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text' | 'default';
  size?: 'medium' | 'large' | 'small' | 'mini' | 'middle';
  disabled?: boolean;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
  nativeType?: 'button' | 'submit' | 'reset';
  children?: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}

/**
 * Button — the primary action element.
 */
const SButton: React.FC<ButtonProps> = ({
  type = 'default',
  size = 'middle',
  disabled = false,
  loading = false,
  nativeType = 'button',
  children,
  onClick,
}) => {
  const classNames = [
    'sw-button',
    `sw-button-${type}`,
    `sw-button-${size}`,
    disabled ? 'sw-button-disabled' : '',
    loading ? 'sw-button-loading' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classNames}
      type={nativeType as 'button' | 'submit' | 'reset'}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <span className="sw-button__loading" />}
      {children}
    </button>
  );
};

export default SButton;
