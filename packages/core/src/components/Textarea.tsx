import React from 'react';
import { theme } from '../styles/theme';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, id, rows = 3, style, 'aria-describedby': ariaDescribedBy, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id || (label ? `${label.toLowerCase().replace(/\s+/g, '-')}-${generatedId}` : generatedId);
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint && !error ? `${textareaId}-hint` : undefined;
    const describedBy = [ariaDescribedBy, errorId, hintId].filter(Boolean).join(' ') || undefined;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
        {label && (
          <label
            htmlFor={textareaId}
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
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          style={{
            width: '100%',
            padding: '8px 12px',
            fontSize: theme.typography.sizes.base,
            fontFamily: theme.typography.fontFamily,
            lineHeight: 1.5,
            color: theme.colors.text.primary,
            background: theme.colors.bg.surface,
            border: `1px solid ${error ? theme.colors.state.conflict.border : theme.colors.border.subtle}`,
            borderRadius: theme.radii.md,
            outline: 'none',
            resize: 'vertical',
            boxSizing: 'border-box',
            transition: 'border-color 0.15s ease',
            ...style,
          }}
          {...props}
        />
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

Textarea.displayName = 'Textarea';
