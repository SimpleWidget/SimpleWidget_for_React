import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import '../../../theme/notification.scss';

export type NotificationType = 'default' | 'primary' | 'success' | 'danger' | 'warning';
export type NotificationPlacement =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export interface NotificationProps {
  title?: string;
  message?: React.ReactNode;
  type?: NotificationType;
  close?: boolean;
  /** Milliseconds before the notification disappears. `0` keeps it visible. */
  duration?: number;
  round?: boolean;
  placement?: NotificationPlacement;
  onClose?: () => void;
}

/**
 * Notification — a transient, self dismissing notification.
 *
 * The auto dismiss timer is paused while the pointer hovers the notification.
 */
const SNotification: React.FC<NotificationProps> = ({
  title = '',
  message = '',
  type = 'default',
  close = false,
  duration = 2500,
  round = false,
  placement = 'top-right',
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
    'sw-notification',
    `sw-notification__${type}`,
    `sw-notification__${placement}`,
    round ? 'sw-notification__round' : '',
  ].filter(Boolean).join(' ');

  if (!visible) return null;

  return (
    <div
      className={className}
      role="alert"
      onMouseEnter={clearTimer}
      onMouseLeave={startTimer}
    >
      <div className="sw-notification__content">
        {title && <h3 className="sw-notification__title">{title}</h3>}
        <div className="sw-notification__message">{message}</div>
      </div>
      {close && <span className="sw-notification__close" onClick={handleClose}>✕</span>}
    </div>
  );
};

export default SNotification;

export interface ShowNotificationOptions {
  title?: string;
  message: React.ReactNode;
  type?: NotificationType;
  duration?: number;
  close?: boolean;
  round?: boolean;
  placement?: NotificationPlacement;
}

/**
 * Shows a notification imperatively.
 *
 * The content is rendered through React — user supplied text is never
 * interpolated into HTML — and the notification is removed from the DOM when
 * it closes.
 */
export function showNotification(options: ShowNotificationOptions): () => void {
  const container = document.createElement('div');
  container.className = 'sw-notification-container';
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
    <SNotification
      title={options.title}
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
