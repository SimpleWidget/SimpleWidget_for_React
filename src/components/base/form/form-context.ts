import { createContext, useContext } from 'react';

export interface FormContextType {
  model: Record<string, any>;
  labelWidth?: string | number;
  labelPosition?: 'left' | 'top';
}

export const FormContext = createContext<FormContextType>({
  model: {},
  labelWidth: '80px',
  labelPosition: 'left',
});

/**
 * Access the closest `SForm` context. Returns `null` when used outside of a form.
 */
export const useFormContext = () => useContext(FormContext);
