import React from 'react';
import { theme } from '../styles/theme';

export type BadgeVariant = 'draft' | 'approved' | 'conflict' | 'stale' | 'neutral' | 'teal';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  icon,
  style,
  ...props
}) => {
  const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
    draft: {
      background: theme.colors.state.draft.bg,
      color: theme.colors.state.draft.text,
      border: `1px solid ${theme.colors.state.draft.border}`,
    },
    approved: {
      background: theme.colors.state.approved.bg,
      color: theme.colors.state.approved.text,
      border: `1px solid ${theme.colors.state.approved.border}`,
    },
    conflict: {
      background: theme.colors.state.conflict.bg,
      color: theme.colors.state.conflict.text,
      border: `1px solid ${theme.colors.state.conflict.border}`,
    },
    stale: {
      background: theme.colors.state.stale.bg,
      color: theme.colors.state.stale.text,
      border: `1px solid ${theme.colors.state.stale.border}`,
    },
    neutral: {
      background: theme.colors.bg.secondary,
      color: theme.colors.text.secondary,
      border: `1px solid ${theme.colors.border.subtle}`,
    },
    teal: {
      background: theme.colors.accent.tealLight,
      color: theme.colors.accent.teal,
      border: `1px solid ${theme.colors.accent.tealBorder}`,
    },
  };

  const sizeStyles: Record<BadgeSize, React.CSSProperties> = {
    sm: {
      padding: '2px 6px',
      fontSize: theme.typography.sizes.xs,
      gap: '4px',
      borderRadius: theme.radii.xs,
    },
    md: {
      padding: '3px 8px',
      fontSize: theme.typography.sizes.sm,
      gap: '6px',
      borderRadius: theme.radii.sm,
    },
  };

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    fontWeight: theme.typography.weights.medium,
    fontFamily: theme.typography.fontFamily,
    lineHeight: 1.2,
    boxSizing: 'border-box',
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...style,
  };

  return (
    <span style={baseStyle} {...props}>
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </span>
  );
};
