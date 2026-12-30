import React from 'react';
import { theme } from '../styles/theme';

export type AvatarKind = 'person' | 'agent';
export type AvatarSize = 'sm' | 'md' | 'lg';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  kind: AvatarKind;
  size?: AvatarSize;
  icon?: React.ReactNode;
  name?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  kind,
  size = 'md',
  icon,
  name,
  style,
  ...props
}) => {
  const sizeMap: Record<AvatarSize, { dimension: number; fontSize: string; radius: string | number }> = {
    sm: { dimension: 22, fontSize: theme.typography.sizes.xs, radius: kind === 'person' ? '50%' : theme.radii.xs },
    md: { dimension: 28, fontSize: theme.typography.sizes.sm, radius: kind === 'person' ? '50%' : theme.radii.sm },
    lg: { dimension: 36, fontSize: theme.typography.sizes.md, radius: kind === 'person' ? '50%' : theme.radii.md },
  };

  const { dimension, fontSize, radius } = sizeMap[size];

  const baseStyle: React.CSSProperties = {
    width: dimension,
    height: dimension,
    borderRadius: radius,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: theme.colors.bg.surface,
    border: `1.5px solid ${kind === 'person' ? theme.colors.text.primary : theme.colors.accent.teal}`,
    color: kind === 'person' ? theme.colors.text.primary : theme.colors.accent.teal,
    fontFamily: theme.typography.fontFamily,
    fontWeight: theme.typography.weights.semibold,
    fontSize,
    flexShrink: 0,
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <div style={baseStyle} title={name} {...props}>
      {icon ? icon : name ? name.slice(0, 1).toUpperCase() : null}
    </div>
  );
};
