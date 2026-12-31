import React, { useState, useRef, useEffect } from 'react';
import { SelectContext, type SelectProps } from './select-context';
import '../../../theme/select.scss';
import '../../../theme/icon.scss';

export { SelectContext };
export type { SelectContextType } from './select-context';

/**
 * Select — a dropdown that shows the `SOption` children.
 */
const SSelect: React.FC<SelectProps> = ({
  value = '',
  placeholder = '请选择',
  disabled = false,
  clearable = false,
  filterable = false,
  size = 'middle',
  prefix,
  children,
  onChange,
  onClear,
  onVisibleChange,
  onFocus,
  onBlur,
}) => {
  const [visible, setVisible] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [selectedLabel, setSelectedLabel] = useState('');
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setVisible((prev) => {
          if (prev) onVisibleChange?.(false);
          return false;
        });
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [onVisibleChange]);

  const handleOptionClick = (val: string | number, label: string) => {
    setSelectedLabel(label);
    setVisible(false);
    setFilterText('');
    onChange?.(val);
    onVisibleChange?.(false);
  };

  const handleToggle = () => {
    if (disabled) return;
    const next = !visible;
    setVisible(next);
    onVisibleChange?.(next);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedLabel('');
    setFilterText('');
    onChange?.('');
    onClear?.();
  };

  const showClear = clearable && !!value && !disabled;

  const wrapperClassName = [
    'sw-select__placeholder',
    selectedLabel || value ? 'sw-select__placeholder--hidden' : '',
  ].filter(Boolean).join(' ');

  const classNames = [
    'sw-select',
    `sw-select--${size}`,
    disabled ? 'sw-select--disabled' : '',
    visible ? 'sw-select--open' : '',
  ].filter(Boolean).join(' ');

  const arrowClassName = [
    'sw-select__arrow',
    visible ? 'sw-select__arrow--open' : '',
  ].filter(Boolean).join(' ');

  return (
    <SelectContext.Provider
      value={{
        props: { value, placeholder, disabled, clearable, filterable, size },
        visible,
        filterText,
        selectedLabel,
        setFilterText,
        handleOptionClick,
      }}
    >
      <div ref={selectRef} className={classNames}>
        <div
          className="sw-select__wrapper"
          tabIndex={disabled ? -1 : 0}
          onClick={handleToggle}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <span className="sw-select__value">
            {prefix ? (
              <span className="sw-select__prefix">{prefix}</span>
            ) : (
              <span className={wrapperClassName}>{placeholder}</span>
            )}
            {selectedLabel && <span className="sw-select__label">{selectedLabel}</span>}
          </span>
          <span className="sw-select__suffix">
            {showClear ? (
              <span className="sw-select__clear" onClick={handleClear}>
                <i className="sw-icon sw-icon-circle-close" />
              </span>
            ) : (
              <span className={arrowClassName}>
                <i className="sw-icon sw-icon-arrow-down" />
              </span>
            )}
          </span>
        </div>
        {visible && (
          <div className="sw-select__dropdown" onClick={(e) => e.stopPropagation()}>
            {filterable && (
              <input
                className="sw-select__filter"
                value={filterText}
                placeholder="请输入关键字筛选"
                autoFocus
                onChange={(e) => setFilterText(e.target.value)}
              />
            )}
            {children}
          </div>
        )}
      </div>
    </SelectContext.Provider>
  );
};

export default SSelect;
