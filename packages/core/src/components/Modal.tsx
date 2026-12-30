import React from 'react';
import { theme } from '../styles/theme';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: number | string;
  role?: 'dialog' | 'alertdialog';
  ariaLabel?: string;
  closeLabel?: string;
  hideCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  description,
  footer,
  children,
  maxWidth = 520,
  role = 'dialog',
  ariaLabel,
  closeLabel = 'Close',
  hideCloseButton = false,
  closeOnBackdrop = true,
  className,
  style,
}) => {
  const titleId = React.useId();
  const descId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: theme.zIndex.modal,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        fontFamily: theme.typography.fontFamily,
      }}
    >
      <div
        aria-hidden="true"
        onClick={closeOnBackdrop ? onClose : undefined}
        style={{
          position: 'fixed',
          inset: 0,
          background: theme.colors.overlay.backdrop,
        }}
      />
      <div
        role={role}
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        aria-label={!title ? ariaLabel : undefined}
        data-state="open"
        className={className}
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          background: theme.colors.bg.surface,
          border: `1px solid ${theme.colors.border.strong}`,
          borderRadius: theme.radii.xl,
          boxShadow: theme.shadows.modal,
          overflow: 'hidden',
          boxSizing: 'border-box',
          ...style,
        }}
      >
        {(title || !hideCloseButton) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 12,
              padding: '14px 18px',
              borderBottom: `1px solid ${theme.colors.border.subtle}`,
            }}
          >
            <div style={{ minWidth: 0 }}>
              {title && (
                <h2
                  id={titleId}
                  style={{
                    margin: 0,
                    fontSize: theme.typography.sizes.md,
                    fontWeight: theme.typography.weights.semibold,
                    color: theme.colors.text.primary,
                  }}
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  id={descId}
                  style={{
                    margin: '4px 0 0',
                    fontSize: theme.typography.sizes.sm,
                    color: theme.colors.text.secondary,
                  }}
                >
                  {description}
                </p>
              )}
            </div>
            {!hideCloseButton && (
              <button
                type="button"
                aria-label={closeLabel}
                onClick={onClose}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: theme.radii.sm,
                  border: '1px solid transparent',
                  background: 'transparent',
                  color: theme.colors.text.secondary,
                  cursor: 'pointer',
                  fontSize: 16,
                  lineHeight: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            )}
          </div>
        )}
        <div style={{ padding: '16px 18px', overflowY: 'auto', flex: 1 }}>{children}</div>
        {footer && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 8,
              padding: '12px 18px',
              borderTop: `1px solid ${theme.colors.border.subtle}`,
              background: theme.colors.bg.primary,
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

Modal.displayName = 'Modal';
