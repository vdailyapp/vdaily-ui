import React from 'react';
import { theme } from '../styles/theme';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  size?: SpinnerSize;
  color?: string;
  label?: string;
}

const SIZE_MAP: Record<SpinnerSize, number> = {
  sm: 14,
  md: 20,
  lg: 28,
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = theme.colors.accent.teal,
  label = 'Loading',
  style,
  className,
  ...props
}) => {
  const dimension = SIZE_MAP[size];

  return (
    <svg
      role="status"
      aria-label={label}
      className={className}
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      style={{
        display: 'inline-block',
        flexShrink: 0,
        color,
        ...style,
      }}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="3"
      />
      <path
        d="M22 12a10 10 0 0 0-10-10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 12 12"
          to="360 12 12"
          dur="0.75s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
};

Spinner.displayName = 'Spinner';
