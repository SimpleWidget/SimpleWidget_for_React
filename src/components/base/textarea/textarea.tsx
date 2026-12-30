import React from 'react';
import '../../../theme/textarea.scss';

export interface TextareaProps {
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  /** The maximum number of characters. */
  maxLength?: number;
  /** Alias of `maxLength`, for parity with the Vue implementation. */
  maxlength?: number;
  showCount?: boolean;
  onChange?: (value: string) => void;
  onFocus?: (e: React.FocusEvent) => void;
  onBlur?: (e: React.FocusEvent) => void;
}

/**
 * Textarea — a multi line text field.
 */
const STextarea: React.FC<TextareaProps> = ({
  value = '',
  placeholder = '',
  disabled = false,
  rows = 3,
  maxLength,
  maxlength,
  showCount = false,
  onChange,
  onFocus,
  onBlur,
}) => {
  const limit = maxLength ?? maxlength;

  const classNames = [
    'sw-textarea',
    disabled ? 'sw-textarea--disabled' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      <textarea
        className="sw-textarea__inner"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={limit}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      {showCount && limit && (
        <span className="sw-textarea__count">
          {value.length} / {limit}
        </span>
      )}
    </div>
  );
};

export default STextarea;
