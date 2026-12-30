import React, { useState, useRef } from 'react';
import '../../../theme/input.scss';
import '../../../theme/icon.scss';

export interface InputProps {
  value?: string | number;
  type?: 'text' | 'password' | 'number';
  size?: 'large' | 'middle' | 'small' | 'mini';
  disabled?: boolean;
  readonly?: boolean;
  autofocus?: boolean;
  name?: string;
  placeholder?: string;
  clear?: boolean;
  showPassword?: boolean;
  search?: boolean;
  maxLength?: number;
  max?: number;
  min?: number;
  icon?: string;
  width?: string | number;
  height?: string | number;
  /** Rendered in front of the input. */
  before?: React.ReactNode;
  /** Rendered after the input. */
  after?: React.ReactNode;
  /** Replaces the default search button. */
  searchBtn?: React.ReactNode;
  /** The text of the default search button. */
  searchText?: string;
  /** Fired on every keystroke. */
  onInput?: (value: string) => void;
  /** Fired when the value is committed (blur or Enter). */
  onChange?: (value: string) => void;
  onFocus?: (e: React.FocusEvent) => void;
  onBlur?: (e: React.FocusEvent) => void;
  onEnter?: (e: React.KeyboardEvent) => void;
  onSearch?: (value: string | number) => void;
  onClear?: () => void;
}

/**
 * Input — a single line text field.
 *
 * `onInput` is fired on every keystroke while `onChange` is only fired once
 * the value is committed (blur or Enter), mirroring the Vue implementation.
 */
const SInput: React.FC<InputProps> = ({
  value = '',
  type = 'text',
  size = 'middle',
  disabled = false,
  readonly = false,
  autofocus = false,
  name = 'sw-input',
  placeholder = '',
  clear = false,
  showPassword = false,
  search = false,
  maxLength,
  max,
  min,
  icon,
  width,
  height,
  before,
  after,
  searchBtn,
  searchText = '搜索',
  onChange,
  onInput,
  onFocus,
  onBlur,
  onEnter,
  onSearch,
  onClear,
}) => {
  const [showPass, setShowPass] = useState(false);
  const [innerValue, setInnerValue] = useState(() => String(value ?? ''));
  const [syncedValue, setSyncedValue] = useState(() => String(value ?? ''));
  const committedRef = useRef(false);

  // Follow the `value` prop when it changes.
  const nextValue = String(value ?? '');
  if (nextValue !== syncedValue) {
    setSyncedValue(nextValue);
    setInnerValue(nextValue);
  }

  const inputType = type === 'password' && showPass ? 'text' : type;

  const classNames = [
    'sw-input',
    `sw-input-${size}`,
    disabled ? 'sw-input-disabled' : '',
    search ? 'sw-input-search' : '',
  ].filter(Boolean).join(' ');

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setInnerValue(next);
    onInput?.(next);
  };

  const commit = () => {
    if (committedRef.current) return;
    committedRef.current = true;
    onChange?.(innerValue);
  };

  const handleBlur = (e: React.FocusEvent) => {
    commit();
    onBlur?.(e);
  };

  const handleClear = () => {
    setInnerValue('');
    committedRef.current = true;
    onChange?.('');
    onClear?.();
  };

  const togglePassword = () => {
    setShowPass(!showPass);
  };

  const handleKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      committedRef.current = false;
      commit();
      onEnter?.(e);
      if (search) {
        onSearch?.(innerValue);
      }
    }
  };

  const handleSearch = () => {
    onSearch?.(innerValue);
  };

  return (
    <div className={classNames} style={style}>
      <div className="sw-input__wrapper">
        {before}

        {icon && <span className={`sw-input__icon sw-icon ${icon}`} />}

        <input
          className="sw-input__inner"
          type={inputType}
          value={innerValue}
          disabled={disabled}
          readOnly={readonly}
          autoFocus={autofocus}
          name={name}
          placeholder={placeholder}
          maxLength={maxLength}
          max={max}
          min={min}
          autoComplete="off"
          onChange={handleInput}
          onFocus={onFocus}
          onBlur={handleBlur}
          onKeyUp={handleKeyUp}
        />

        {clear && innerValue && (
          <span className="sw-input__clear-btn sw-icon sw-icon-close" onClick={handleClear} />
        )}

        {showPassword && (
          <span
            className={`sw-input__password-btn sw-icon ${showPass ? 'sw-icon-eye-outline' : 'sw-icon-eye-off-outline'}`}
            onClick={togglePassword}
          />
        )}

        {after}
      </div>

      {search && (
        <div className="sw-input__search" onClick={handleSearch}>
          {searchBtn ?? (
            <button className="sw-input__search-btn sw-button sw-button-primary sw-button-middle">
              {searchText}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SInput;
