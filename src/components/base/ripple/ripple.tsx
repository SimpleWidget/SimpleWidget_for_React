import React, { useRef } from 'react';
import '../../../theme/ripple.scss';

type RippleType = 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info';

export interface RippleProps {
  ripplesColor?: string;
  /** The duration of the ripple animation in milliseconds. */
  duration?: number;
  type?: RippleType;
  disabled?: boolean;
  /** The opacity of the ripple when it appears. */
  startOpacity?: number;
  /** The opacity of the ripple when it disappears. */
  endOpacity?: number;
  children?: React.ReactNode;
}

const COLOR_LIST: Record<string, string> = {
  default: '#f0f0f0',
  primary: '#2d5af1',
  success: '#52b35e',
  danger: '#ff0200',
  warning: '#fcc202',
  info: '#1d1d1f',
};

/**
 * Ripple — adds a material style ripple effect to its children.
 */
const SRipple: React.FC<RippleProps> = ({
  ripplesColor = '',
  duration = 400,
  type = 'default',
  disabled = false,
  startOpacity = 0.6,
  endOpacity = 0,
  children,
}) => {
  const rippleRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    if (disabled) return;

    const color = ripplesColor || COLOR_LIST[type] || COLOR_LIST.default;
    const rippleEl = document.createElement('span');
    rippleEl.className = 'sw-ripple__animation';

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    rippleEl.style.left = `${x}px`;
    rippleEl.style.top = `${y}px`;
    rippleEl.style.background = color;
    rippleEl.style.animationDuration = `${duration}ms`;
    rippleEl.style.setProperty('--sw-ripple-start-opacity', String(startOpacity));
    rippleEl.style.setProperty('--sw-ripple-end-opacity', String(endOpacity));

    if (rippleRef.current) {
      rippleRef.current.appendChild(rippleEl);

      setTimeout(() => {
        rippleEl.remove();
      }, duration);
    }
  };

  return (
    <div ref={rippleRef} className="sw-ripple" onClick={handleClick}>
      {children}
    </div>
  );
};

export default SRipple;
