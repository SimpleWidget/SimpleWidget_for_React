import React from 'react';
import '../../../theme/switch.scss';

export interface SwitchProps {
  checked?: boolean;
  disabled?: boolean;
  activeColor?: string;
  inactiveColor?: string;
  onChange?: (value: boolean) => void;
}

/**
 * Switch — a two state toggle.
 */
const SSwitch: React.FC<SwitchProps> = ({
  checked = false,
  disabled = false,
  activeColor,
  inactiveColor,
  onChange,
}) => {
  const classNames = [
    'sw-switch',
    checked ? 'sw-switch--checked' : '',
    disabled ? 'sw-switch--disabled' : '',
  ].filter(Boolean).join(' ');

  const style: React.CSSProperties & Record<string, string> = {};
  if (checked && activeColor) style['--sw-switch-active-color'] = activeColor;
  if (!checked && inactiveColor) style['--sw-switch-inactive-color'] = inactiveColor;

  const handleClick = () => {
    if (disabled) return;
    onChange?.(!checked);
  };

  return (
    <div
      className={classNames}
      style={style}
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <span className="sw-switch__core" />
    </div>
  );
};

export default SSwitch;
