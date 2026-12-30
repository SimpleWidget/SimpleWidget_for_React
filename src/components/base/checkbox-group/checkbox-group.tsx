import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CheckboxGroupContextType {
  value: string[];
  disabled: boolean;
  setValue: (val: string[]) => void;
}

export const CheckboxGroupContext = createContext<CheckboxGroupContextType | null>(null);

/**
 * Access the closest `SCheckboxGroup` context.
 */
export const useCheckboxGroup = () => {
  const context = useContext(CheckboxGroupContext);
  if (!context) {
    throw new Error('Checkbox must be used within CheckboxGroup');
  }
  return context;
};

export interface CheckboxGroupProps {
  /**
   * The selected values. `modelValue` is accepted as an alias for parity with
   * the Vue implementation.
   */
  value?: string[];
  modelValue?: string[];
  disabled?: boolean;
  onChange?: (value: string[]) => void;
  children?: React.ReactNode;
}

/**
 * CheckboxGroup — groups `SCheckbox` children and owns the selected values.
 */
export const SCheckboxGroup: React.FC<CheckboxGroupProps> = ({
  value,
  modelValue,
  disabled = false,
  onChange,
  children,
}) => {
  const controlled = value ?? modelValue ?? [];
  const [localValue, setLocalValue] = useState<string[]>(controlled);

  useEffect(() => {
    setLocalValue(controlled);
  }, [controlled]);

  const setValue = (val: string[]) => {
    setLocalValue(val);
    onChange?.(val);
  };

  return (
    <CheckboxGroupContext.Provider value={{ value: localValue, disabled, setValue }}>
      <div className="sw-checkbox-group">{children}</div>
    </CheckboxGroupContext.Provider>
  );
};

export default SCheckboxGroup;
