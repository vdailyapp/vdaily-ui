import React from 'react';
import { theme } from '../styles/theme';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon, style, id, 'aria-describedby': ariaDescribedBy, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || (label ? `${label.toLowerCase().replace(/\s+/g, '-')}-${generatedId}` : generatedId);
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint && !error ? `${inputId}-hint` : undefined;
    const describedBy = [ariaDescribedBy, errorId, hintId].filter(Boolean).join(' ') || undefined;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
        {label && (
          <label
            htmlFor={inputId}
            style={{
              fontSize: theme.typography.sizes.sm,
              fontWeight: theme.typography.weights.medium,
              color: theme.colors.text.secondary,
              fontFamily: theme.typography.fontFamily,
            }}
          >
            {label}
          </label>
        )}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '100%' }}>
          {icon && (
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 10,
                display: 'flex',
                alignItems: 'center',
                color: theme.colors.text.muted,
                pointerEvents: 'none',
              }}
            >
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            style={{
              width: '100%',
              padding: icon ? '6px 12px 6px 34px' : '6px 12px',
              fontSize: theme.typography.sizes.base,
              fontFamily: theme.typography.fontFamily,
              color: theme.colors.text.primary,
              background: theme.colors.bg.surface,
              border: `1px solid ${error ? theme.colors.state.conflict.border : theme.colors.border.subtle}`,
              borderRadius: theme.radii.md,
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.15s ease',
              ...style,
            }}
            {...props}
          />
        </div>
        {hint && !error && (
          <span id={hintId} style={{ fontSize: theme.typography.sizes.xs, color: theme.colors.text.muted }}>
            {hint}
          </span>
        )}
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

Input.displayName = 'Input';
