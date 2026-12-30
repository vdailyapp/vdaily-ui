import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type IconNodeChild = [
  tag: 'path' | 'circle' | 'rect' | 'line' | 'polyline' | 'polygon' | 'ellipse',
  attrs: Record<string, string | number>
];

export type IconNode = IconNodeChild[];

export interface IconBaseProps {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
  absoluteStrokeWidth?: boolean;
  title?: string;
  children?: ReactNode;
}

export type WebIconProps = IconBaseProps & Omit<ComponentPropsWithoutRef<'svg'>, 'children'>;

export interface NativeSvgProps {
  width?: number | string;
  height?: number | string;
  viewBox?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number | string;
  strokeLinecap?: 'butt' | 'round' | 'square';
  strokeLinejoin?: 'miter' | 'round' | 'bevel';
  accessible?: boolean;
  accessibilityRole?: string;
  accessibilityLabel?: string;
  children?: ReactNode;
  [key: string]: unknown;
}

export type NativeIconProps = IconBaseProps & Omit<NativeSvgProps, 'children'>;
