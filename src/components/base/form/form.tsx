import React from 'react';
import { FormContext, type FormModel } from './form-context';
import SFormItem from '../form-item/form-item';
import '../../../theme/form.scss';

export { FormContext };
export type { FormContextType, FormModel } from './form-context';

export interface FormProps {
  model?: FormModel;
  labelWidth?: string | number;
  labelPosition?: 'left' | 'top';
  onSubmit?: (data: FormModel) => void;
  children?: React.ReactNode;
}

/**
 * Form — provides the form context (model / labelWidth / labelPosition) to
 * every `SFormItem` rendered inside of it.
 */
export const SForm: React.FC<FormProps> = ({
  model = {},
  labelWidth = '80px',
  labelPosition = 'left',
  onSubmit,
  children,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(model);
  };

  return (
    <FormContext.Provider value={{ model, labelWidth, labelPosition }}>
      <form
        className={`sw-form sw-form--label-${labelPosition}`}
        onSubmit={handleSubmit}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
};

export { SFormItem };
export default SForm;
