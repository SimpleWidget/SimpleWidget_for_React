import { createContext, useContext } from 'react';

export interface SelectProps {
  /** The selected value. */
  value?: string | number;
  placeholder?: string;
  disabled?: boolean;
  clearable?: boolean;
  filterable?: boolean;
  size?: 'large' | 'middle' | 'small' | 'mini';
  /** Content rendered in front of the selected value. */
  prefix?: React.ReactNode;
  children?: React.ReactNode;
  onChange?: (value: string | number) => void;
  onClear?: () => void;
  onVisibleChange?: (visible: boolean) => void;
  /** Fired when the select gains the focus. */
  onFocus?: () => void;
  /** Fired when the select loses the focus. */
  onBlur?: () => void;
}

export interface SelectContextType {
  props: SelectProps;
  visible: boolean;
  filterText: string;
  selectedLabel: string;
  setFilterText: (text: string) => void;
  handleOptionClick: (value: string | number, label: string) => void;
}

export const SelectContext = createContext<SelectContextType | null>(null);

/**
 * Access the closest `SSelect` context.
 */
export const useSelectContext = () => {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error('Option must be used within Select');
  }
  return context;
};
