import React from 'react';
import { theme } from '../styles/theme';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: string;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      error,
      indeterminate = false,
      disabled,
      id,
      style,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const descId = description ? `${inputId}-desc` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [ariaDescribedBy, errorId, descId].filter(Boolean).join(' ') || undefined;

    const innerRef = React.useRef<HTMLInputElement | null>(null);

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label
          htmlFor={inputId}
          style={{
            display: 'inline-flex',
            alignItems: 'flex-start',
            gap: 8,
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.55 : 1,
            fontFamily: theme.typography.fontFamily,
          }}
        >
          <input
            ref={setRefs}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            style={{
              width: 15,
              height: 15,
              margin: '2px 0 0',
              accentColor: theme.colors.accent.teal,
              cursor: disabled ? 'not-allowed' : 'pointer',
              flexShrink: 0,
              ...style,
            }}
            {...props}
          />
          {(label || description) && (
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {label && (
                <span style={{ fontSize: theme.typography.sizes.base, color: theme.colors.text.primary, lineHeight: 1.35 }}>
                  {label}
                </span>
              )}
              {description && (
                <span id={descId} style={{ fontSize: theme.typography.sizes.xs, color: theme.colors.text.muted, lineHeight: 1.4 }}>
                  {description}
                </span>
              )}
            </span>
          )}
        </label>
        {error && (
          <span
            id={errorId}
            role="alert"
            style={{ fontSize: theme.typography.sizes.xs, color: theme.colors.state.conflict.text }}
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
