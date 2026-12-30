import React, { useContext } from 'react';
import { CheckboxGroupContext } from '../checkbox-group/checkbox-group';
import '../../../theme/checkbox.scss';

export interface CheckboxProps {
  /**
   * The checked state when used standalone. Inside a `SCheckboxGroup` the
   * group owns the state and `label` identifies the option.
   */
  value?: boolean | string[];
  label?: string | number | boolean;
  disabled?: boolean;
  border?: boolean;
  showLabel?: boolean;
  children?: React.ReactNode;
  onChange?: (value: boolean | string[]) => void;
}

/**
 * Checkbox — a single checkbox, optionally part of a `SCheckboxGroup`.
 */
const SCheckbox: React.FC<CheckboxProps> = ({
  value = false,
  label,
  disabled = false,
  border = false,
  showLabel = true,
  children,
  onChange,
}) => {
  const groupContext = useContext(CheckboxGroupContext);

  const isInGroup = !!groupContext;
  const isChecked = isInGroup
    ? groupContext.value.includes(label as string)
    : value === true;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isInGroup && groupContext) {
      const arr = [...groupContext.value];
      if (e.target.checked) {
        arr.push(label as string);
      } else {
        const idx = arr.indexOf(label as string);
        if (idx > -1) arr.splice(idx, 1);
      }
      groupContext.setValue(arr);
      onChange?.(arr);
    } else {
      const newValue = e.target.checked;
      onChange?.(newValue);
    }
  };

  const isDisabled = disabled || (groupContext?.disabled ?? false);

  const classNames = [
    'sw-checkbox',
    isChecked ? 'sw-checkbox--checked' : '',
    isDisabled ? 'sw-checkbox--disabled' : '',
    border ? 'sw-checkbox--border' : '',
  ].filter(Boolean).join(' ');

  return (
    <label className={classNames}>
      <input
        type="checkbox"
        className="sw-checkbox__input"
        value={label === undefined ? undefined : String(label)}
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
      />
      <span className="sw-checkbox__box" />
      <span className="sw-checkbox__text">
        {children}
        {!children && showLabel && label}
      </span>
    </label>
  );
};

export default SCheckbox;
