import React, { useMemo, useRef, useCallback } from 'react';
import '../../../theme/slider.scss';

export interface SliderProps {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showInput?: boolean;
}

/**
 * Slider — pick a value by dragging the thumb.
 */
const SSlider: React.FC<SliderProps> = ({
  value = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showInput = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const percentage = useMemo(() => {
    if (max === min) return 0;
    return ((value - min) / (max - min)) * 100;
  }, [value, min, max]);

  const clamp = useCallback(
    (val: number) => Math.min(Math.max(val, min), max),
    [min, max]
  );

  const snap = useCallback(
    (val: number) => {
      if (!step) return clamp(val);
      const steps = Math.round((val - min) / step);
      return clamp(min + steps * step);
    },
    [clamp, min, step]
  );

  const valueFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return value;
      const rect = track.getBoundingClientRect();
      if (rect.width === 0) return value;
      const ratio = (clientX - rect.left) / rect.width;
      return snap(min + ratio * (max - min));
    },
    [max, min, snap, value]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    const target = e.currentTarget;
    target.setPointerCapture?.(e.pointerId);

    const handleMove = (ev: PointerEvent) => {
      onChange?.(valueFromClientX(ev.clientX));
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);

    onChange?.(valueFromClientX(e.clientX));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (!Number.isFinite(val)) return;
    onChange?.(clamp(val));
  };

  const className = `sw-slider ${disabled ? 'sw-slider--disabled' : ''}`;

  return (
    <div className={className}>
      <div
        className="sw-slider__track"
        ref={trackRef}
        onPointerDown={handlePointerDown}
      >
        <div className="sw-slider__fill" style={{ width: `${percentage}%` }} />
        <div
          className="sw-slider__thumb"
          style={{ left: `${percentage}%` }}
          role="slider"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              e.preventDefault();
              onChange?.(snap(value - step));
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              e.preventDefault();
              onChange?.(snap(value + step));
            }
          }}
        />
      </div>
      {showInput && (
        <input
          type="number"
          className="sw-slider__input"
          value={value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={handleInput}
        />
      )}
    </div>
  );
};

export default SSlider;
