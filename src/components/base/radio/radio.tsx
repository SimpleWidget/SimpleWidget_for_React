import React, { useContext } from 'react';
import { RadioGroupContext } from '../radio-group/radio-group';
import '../../../theme/radio.scss';

export interface RadioProps {
  /**
   * The value this radio represents. Inside a `SRadioGroup` the group owns the
   * state and `label` identifies the option.
   */
  value?: string | number;
  label?: string | number;
  disabled?: boolean;
  border?: boolean;
  children?: React.ReactNode;
  onChange?: (value: string | number) => void;
}

/**
 * Radio — a single radio, optionally part of a `SRadioGroup`.
 */
const SRadio: React.FC<RadioProps> = ({
  value,
  label,
  disabled = false,
  border = false,
  children,
  onChange,
}) => {
  const groupContext = useContext(RadioGroupContext);

  const isInGroup = !!groupContext;
  const currentValue = label ?? value ?? '';
  const isChecked = isInGroup ? groupContext?.value === currentValue : value === label;

  const handleChange = () => {
    if (groupContext) {
      groupContext.setValue(currentValue);
    }
    onChange?.(currentValue);
  };

  const isDisabled = disabled || (groupContext?.disabled ?? false);

  const classNames = [
    'sw-radio',
    isChecked ? 'sw-radio--checked' : '',
    isDisabled ? 'sw-radio--disabled' : '',
    border ? 'sw-radio--border' : '',
  ].filter(Boolean).join(' ');

  return (
    <label className={classNames}>
      <input
        type="radio"
        className="sw-radio__input"
        value={currentValue}
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
      />
      <span className="sw-radio__box" />
      <span className="sw-radio__text">
        {children}
        {!children && label}
      </span>
    </label>
  );
};

export default SRadio;
