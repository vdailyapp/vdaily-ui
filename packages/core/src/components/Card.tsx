import React from 'react';
import { theme } from '../styles/theme';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'surface' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  style,
  ...props
}) => {
  const paddingMap = {
    none: 0,
    sm: '8px 12px',
    md: '14px 16px',
    lg: '20px 24px',
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    default: {
      background: theme.colors.bg.surface,
      border: `1px solid ${theme.colors.border.subtle}`,
      borderRadius: theme.radii.lg,
      boxShadow: theme.shadows.card,
    },
    surface: {
      background: theme.colors.bg.primary,
      border: `1px solid ${theme.colors.border.subtle}`,
      borderRadius: theme.radii.lg,
    },
    subtle: {
      background: theme.colors.bg.secondary,
      border: `1px solid ${theme.colors.border.subtle}`,
      borderRadius: theme.radii.md,
    },
  };

  return (
    <div
      style={{
        boxSizing: 'border-box',
        padding: paddingMap[padding],
        ...variantStyles[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
