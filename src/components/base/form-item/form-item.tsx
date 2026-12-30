import React from 'react';
import { useFormContext } from '../form/form-context';

export interface FormItemProps {
  label?: string;
  prop?: string;
  children?: React.ReactNode;
}

/**
 * FormItem — a single labelled row of a `SForm`.
 */
export const SFormItem: React.FC<FormItemProps> = ({
  label = '',
  children,
}) => {
  const { labelWidth } = useFormContext();

  const width = typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth;

  return (
    <div className="sw-form__item">
      {label && (
        <label className="sw-form__item-label" style={{ width }}>
          {label}
        </label>
      )}
      <div className="sw-form__item-control">
        {children}
      </div>
    </div>
  );
};

export default SFormItem;
