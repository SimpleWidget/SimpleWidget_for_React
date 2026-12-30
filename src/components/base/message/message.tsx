import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import '../../../theme/message.scss';

export type MessageType = 'default' | 'primary' | 'success' | 'danger' | 'warning';
export type MessagePlacement =
  | 'top'
  | 'top-left'
  | 'top-right'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right';

export interface MessageProps {
  message?: React.ReactNode;
  type?: MessageType;
  close?: boolean;
  /** Milliseconds before the message disappears. `0` keeps it visible. */
  duration?: number;
  round?: boolean;
  placement?: MessagePlacement;
  onClose?: () => void;
}

/**
 * Message — a transient, self dismissing notification.
 *
 * The auto dismiss timer is paused while the pointer hovers the message.
 */
const SMessage: React.FC<MessageProps> = ({
  message = '',
  type = 'default',
  close = false,
  duration = 2500,
  round = false,
  placement = 'top',
  onClose,
}) => {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    if (duration > 0) {
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setVisible(false);
        onCloseRef.current?.();
      }, duration);
    }
  }, [clearTimer, duration]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer, clearTimer]);

  const handleClose = () => {
    clearTimer();
    setVisible(false);
    onCloseRef.current?.();
  };

  const className = [
    'sw-message',
    `sw-message__${type}`,
    `sw-message__${placement}`,
    round ? 'sw-message__round' : '',
  ].filter(Boolean).join(' ');

  if (!visible) return null;

  return (
    <div
      className={className}
      role="alert"
      onMouseEnter={clearTimer}
      onMouseLeave={startTimer}
    >
      <div className="sw-message__text">{message}</div>
      {close && <span className="sw-message__close" onClick={handleClose}>✕</span>}
    </div>
  );
};

export default SMessage;

export interface ShowMessageOptions {
  message: React.ReactNode;
  type?: MessageType;
  duration?: number;
  close?: boolean;
  round?: boolean;
  placement?: MessagePlacement;
}

/**
 * Shows a message imperatively.
 *
 * The content is rendered through React — user supplied text is never
 * interpolated into HTML — and the toast is removed from the DOM when it
 * closes.
 */
export function showMessage(options: ShowMessageOptions): () => void {
  const container = document.createElement('div');
  container.className = 'sw-message-container';
  document.body.appendChild(container);

  const root = createRoot(container);
  let closed = false;

  const destroy = () => {
    if (closed) return;
    closed = true;
    setTimeout(() => {
      root.unmount();
      container.remove();
    }, 0);
  };

  root.render(
    <SMessage
      message={options.message}
      type={options.type}
      duration={options.duration}
      close={options.close}
      round={options.round}
      placement={options.placement}
      onClose={destroy}
    />
  );

  return destroy;
}
