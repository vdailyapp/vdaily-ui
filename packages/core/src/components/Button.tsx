import React from 'react';
import { theme } from '../styles/theme';
import { Spinner } from './Spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'secondary',
      size = 'md',
      icon,
      iconPosition = 'left',
      loading = false,
      disabled,
      type = 'button',
      style,
      ...props
    },
    ref
  ) => {
    const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
      sm: {
        padding: '4px 8px',
        fontSize: theme.typography.sizes.sm,
        gap: '6px',
        borderRadius: theme.radii.sm,
      },
      md: {
        padding: '6px 12px',
        fontSize: theme.typography.sizes.base,
        gap: '8px',
        borderRadius: theme.radii.md,
      },
      lg: {
        padding: '10px 16px',
        fontSize: theme.typography.sizes.md,
        gap: '10px',
        borderRadius: theme.radii.lg,
      },
    };

    const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
      primary: {
        background: theme.colors.accent.teal,
        color: theme.colors.text.inverse,
        border: `1px solid ${theme.colors.accent.tealDark}`,
      },
      secondary: {
        background: theme.colors.bg.surface,
        color: theme.colors.text.primary,
        border: `1px solid ${theme.colors.border.subtle}`,
      },
      outline: {
        background: 'transparent',
        color: theme.colors.accent.teal,
        border: `1px solid ${theme.colors.accent.teal}`,
      },
      ghost: {
        background: 'transparent',
        color: theme.colors.text.primary,
        border: '1px solid transparent',
      },
      danger: {
        background: theme.colors.state.conflict.bg,
        color: theme.colors.state.conflict.text,
        border: `1px solid ${theme.colors.state.conflict.border}`,
      },
    };

    const baseStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: theme.typography.fontFamily,
      fontWeight: theme.typography.weights.medium,
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      opacity: disabled || loading ? 0.6 : 1,
      transition: 'all 0.15s ease',
      outline: 'none',
      boxSizing: 'border-box',
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...style,
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        style={baseStyle}
        {...props}
      >
        {loading && <Spinner size="sm" color="currentColor" label="Loading" />}
        {!loading && icon && iconPosition === 'left' && (
          <span style={{ display: 'flex', alignItems: 'center' }} aria-hidden="true">
            {icon}
          </span>
        )}
        {children && <span>{children}</span>}
        {!loading && icon && iconPosition === 'right' && (
          <span style={{ display: 'flex', alignItems: 'center' }} aria-hidden="true">
            {icon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
