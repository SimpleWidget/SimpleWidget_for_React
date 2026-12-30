import { createContext, useContext } from 'react';

export type FormModel = Record<string, unknown>;

export interface FormContextType {
  model: FormModel;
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
