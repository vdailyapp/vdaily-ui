import React from 'react';
import { theme } from '../styles/theme';

export type DividerSpacing = 'sm' | 'md' | 'lg';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: React.ReactNode;
  spacing?: DividerSpacing;
}

const SPACING_MAP: Record<DividerSpacing, number> = {
  sm: 8,
  md: 16,
  lg: 24,
};

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  label,
  spacing = 'md',
  style,
  ...props
}) => {
  const gap = SPACING_MAP[spacing];

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        style={{
          width: 1,
          alignSelf: 'stretch',
          minHeight: 16,
          margin: `0 ${gap}px`,
          background: theme.colors.border.subtle,
          flexShrink: 0,
          ...style,
        }}
        {...props}
      />
    );
  }

  if (label !== undefined) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          margin: `${gap}px 0`,
          fontSize: theme.typography.sizes.xs,
          fontFamily: theme.typography.fontFamily,
          color: theme.colors.text.muted,
          ...style,
        }}
        {...props}
      >
        <span aria-hidden="true" style={{ flex: 1, height: 1, background: theme.colors.border.subtle }} />
        <span>{label}</span>
        <span aria-hidden="true" style={{ flex: 1, height: 1, background: theme.colors.border.subtle }} />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      style={{
        width: '100%',
        height: 1,
        margin: `${gap}px 0`,
        background: theme.colors.border.subtle,
        flexShrink: 0,
        ...style,
      }}
      {...props}
    />
  );
};

Divider.displayName = 'Divider';
