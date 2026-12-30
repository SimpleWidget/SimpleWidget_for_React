import React from 'react';
import { createPortal } from 'react-dom';
import '../../../theme/dialog.scss';

export interface DialogProps {
  visible: boolean;
  title?: string;
  width?: string | number;
  fullscreen?: boolean;
  showMask?: boolean;
  maskClose?: boolean;
  /** Renders the dialog at the end of `document.body`. */
  appendToBody?: boolean;
  showHeader?: boolean;
  showCloseIcon?: boolean;
  /** Rendered before the title. */
  headerBefore?: React.ReactNode;
  /** Rendered after the title, replacing the close icon. */
  headerAfter?: React.ReactNode;
  /** Rendered below the body. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
}

/**
 * Dialog — a modal window.
 */
const SDialog: React.FC<DialogProps> = ({
  visible = false,
  title = '',
  width,
  fullscreen = false,
  showMask = true,
  maskClose = true,
  appendToBody = false,
  showHeader = true,
  showCloseIcon = true,
  headerBefore,
  headerAfter,
  footer,
  children,
  onClose,
}) => {
  const handleMaskClick = () => {
    if (maskClose) {
      onClose?.();
    }
  };

  const dialogClassName = [
    'sw-dialog',
    fullscreen ? 'sw-dialog__fullscreen' : '',
  ].filter(Boolean).join(' ');

  const containerStyle: React.CSSProperties = {};
  if (width) {
    containerStyle.width = typeof width === 'number' ? `${width}px` : width;
  }

  if (!visible) return null;

  const content = (
    <div className={dialogClassName}>
      {showMask && <div className="sw-dialog__mask" onClick={handleMaskClick} />}
      <div className="sw-dialog__wrapper">
        <div className="sw-dialog__container" style={containerStyle}>
          {showHeader && (
            <header className="sw-dialog__header">
              <div className="sw-dialog__header-before">{headerBefore}</div>
              <div className="sw-dialog__header-center">{title}</div>
              <div className="sw-dialog__header-after">
                {headerAfter ??
                  (showCloseIcon ? (
                    <span className="sw-dialog__close" onClick={onClose}>✕</span>
                  ) : null)}
              </div>
            </header>
          )}
          {children !== undefined && children !== null && (
            <section className="sw-dialog__body">{children}</section>
          )}
          {footer && <footer className="sw-dialog__footer">{footer}</footer>}
        </div>
      </div>
    </div>
  );

  if (appendToBody && typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }

  return content;
};

export default SDialog;
