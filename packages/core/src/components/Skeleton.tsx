import React from 'react';
import { theme } from '../styles/theme';

export type SkeletonVariant = 'text' | 'rect' | 'circle';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
  variant?: SkeletonVariant;
  radius?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  variant = 'rect',
  radius,
  style,
  ...props
}) => {
  const defaultHeight = variant === 'text' ? 12 : variant === 'circle' ? 32 : 40;
  const defaultWidth = variant === 'circle' ? defaultHeight : '100%';
  const resolvedRadius =
    radius !== undefined
      ? radius
      : variant === 'circle'
        ? theme.radii.full
        : variant === 'text'
          ? theme.radii.sm
          : theme.radii.md;

  return (
    <div
      aria-hidden="true"
      style={{
        width: width ?? defaultWidth,
        height: height ?? defaultHeight,
        borderRadius: resolvedRadius,
        background: theme.colors.bg.muted,
        flexShrink: 0,
        ...style,
      }}
      {...props}
    />
  );
};

Skeleton.displayName = 'Skeleton';
