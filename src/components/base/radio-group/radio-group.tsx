import React, { createContext, useContext, useState } from 'react';

export interface RadioGroupContextType {
  value: string | number;
  disabled: boolean;
  setValue: (val: string | number) => void;
}

export const RadioGroupContext = createContext<RadioGroupContextType | null>(null);

/**
 * Access the closest `SRadioGroup` context.
 */
export const useRadioGroup = () => {
  const context = useContext(RadioGroupContext);
  if (!context) {
    throw new Error('Radio must be used within RadioGroup');
  }
  return context;
};

export interface RadioGroupProps {
  /**
   * The selected value. `modelValue` is accepted as an alias for parity with
   * the Vue implementation.
   */
  value?: string | number;
  modelValue?: string | number;
  disabled?: boolean;
  onChange?: (value: string | number) => void;
  children?: React.ReactNode;
}

/**
 * RadioGroup — groups `SRadio` children and owns the selected value.
 */
export const SRadioGroup: React.FC<RadioGroupProps> = ({
  value,
  modelValue,
  disabled = false,
  onChange,
  children,
}) => {
  const controlled = value ?? modelValue ?? '';
  const [localValue, setLocalValue] = useState<string | number>(controlled);
  const [syncedValue, setSyncedValue] = useState<string | number>(controlled);

  // Follow the `value` prop when it changes.
  if (controlled !== syncedValue) {
    setSyncedValue(controlled);
    setLocalValue(controlled);
  }

  const setValue = (val: string | number) => {
    setLocalValue(val);
    onChange?.(val);
  };

  return (
    <RadioGroupContext.Provider value={{ value: localValue, disabled, setValue }}>
      <div className="sw-radio-group">{children}</div>
    </RadioGroupContext.Provider>
  );
};

export default SRadioGroup;
