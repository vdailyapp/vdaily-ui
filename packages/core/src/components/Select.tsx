import React from 'react';
import { theme } from '../styles/theme';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options?: readonly SelectOption[];
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      hint,
      options,
      placeholder,
      children,
      id,
      style,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const selectId = id || (label ? `${label.toLowerCase().replace(/\s+/g, '-')}-${generatedId}` : generatedId);
    const errorId = error ? `${selectId}-error` : undefined;
    const hintId = hint && !error ? `${selectId}-hint` : undefined;
    const describedBy = [ariaDescribedBy, errorId, hintId].filter(Boolean).join(' ') || undefined;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
        {label && (
          <label
            htmlFor={selectId}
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
        <select
          ref={ref}
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          style={{
            width: '100%',
            padding: '6px 12px',
            fontSize: theme.typography.sizes.base,
            fontFamily: theme.typography.fontFamily,
            color: theme.colors.text.primary,
            background: theme.colors.bg.surface,
            border: `1px solid ${error ? theme.colors.state.conflict.border : theme.colors.border.subtle}`,
            borderRadius: theme.radii.md,
            outline: 'none',
            boxSizing: 'border-box',
            cursor: props.disabled ? 'not-allowed' : 'pointer',
            transition: 'border-color 0.15s ease',
            ...style,
          }}
          {...props}
        >
          {placeholder !== undefined && (
            <option value="" disabled={props.required}>
              {placeholder}
            </option>
          )}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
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

Select.displayName = 'Select';
