import React, { useState, useEffect, useRef } from 'react';
import '../../../theme/back-top.scss';

export interface BackTopProps {
  /**
   * A CSS selector pointing at the scrollable container. Defaults to the
   * document itself.
   */
  target?: string;
  /** The scroll offset (in pixels) above which the button becomes visible. */
  visibleHeight?: number;
  /** The scroll offset the button scrolls back to. */
  top?: number;
  children?: React.ReactNode;
}

/**
 * BackTop — a button that scrolls the page (or a scroll container) back to
 * the top.
 */
const SBackTop: React.FC<BackTopProps> = ({
  target,
  visibleHeight = 200,
  top = 0,
  children,
}) => {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLElement | Window | null>(null);

  useEffect(() => {
    const container = target
      ? (document.querySelector(target) as HTMLElement | null)
      : (document.documentElement as HTMLElement);

    if (!container) return;

    containerRef.current = container;

    const getScrollTop = () => {
      if (container === document.documentElement) {
        return document.documentElement.scrollTop || document.body.scrollTop;
      }
      return (container as HTMLElement).scrollTop;
    };

    const handleScroll = () => {
      setVisible(getScrollTop() > visibleHeight);
    };

    const scrollTarget = target ? container : window;
    scrollTarget.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      scrollTarget.removeEventListener('scroll', handleScroll);
    };
  }, [target, visibleHeight]);

  const handleClick = () => {
    if (target && containerRef.current) {
      (containerRef.current as HTMLElement).scrollTo({ top, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <div className="sw-back-top" onClick={handleClick}>
      {children || '↑'}
    </div>
  );
};

export default SBackTop;
