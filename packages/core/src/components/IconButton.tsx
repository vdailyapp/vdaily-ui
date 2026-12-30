import React from 'react';
import { theme } from '../styles/theme';
import { Spinner } from './Spinner';

export type IconButtonVariant = 'subtle' | 'ghost' | 'outline' | 'primary' | 'danger';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  loading?: boolean;
}

const SIZE_MAP: Record<IconButtonSize, { dimension: number; radius: string }> = {
  sm: { dimension: 26, radius: theme.radii.sm },
  md: { dimension: 32, radius: theme.radii.md },
  lg: { dimension: 38, radius: theme.radii.lg },
};

const VARIANT_MAP: Record<IconButtonVariant, React.CSSProperties> = {
  subtle: {
    background: theme.colors.bg.secondary,
    color: theme.colors.text.primary,
    border: `1px solid ${theme.colors.border.subtle}`,
  },
  ghost: {
    background: 'transparent',
    color: theme.colors.text.secondary,
    border: '1px solid transparent',
  },
  outline: {
    background: 'transparent',
    color: theme.colors.accent.teal,
    border: `1px solid ${theme.colors.accent.teal}`,
  },
  primary: {
    background: theme.colors.accent.teal,
    color: theme.colors.text.inverse,
    border: `1px solid ${theme.colors.accent.tealDark}`,
  },
  danger: {
    background: theme.colors.state.conflict.bg,
    color: theme.colors.state.conflict.text,
    border: `1px solid ${theme.colors.state.conflict.border}`,
  },
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      label,
      variant = 'ghost',
      size = 'md',
      loading = false,
      disabled,
      type = 'button',
      title,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const { dimension, radius } = SIZE_MAP[size];

    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        title={title ?? label}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        style={{
          width: dimension,
          height: dimension,
          padding: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius,
          cursor: disabled || loading ? 'not-allowed' : 'pointer',
          opacity: disabled || loading ? 0.55 : 1,
          transition: 'all 0.15s ease',
          flexShrink: 0,
          boxSizing: 'border-box',
          ...VARIANT_MAP[variant],
          ...style,
        }}
        {...props}
      >
        {loading ? <Spinner size="sm" color="currentColor" label={label} /> : children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
