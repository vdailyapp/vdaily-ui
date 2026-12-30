import React from 'react';
import { theme, type Tone } from '../styles/theme';

export type ProgressBarSize = 'sm' | 'md';

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  tone?: Tone;
  size?: ProgressBarSize;
  label?: string;
  showValue?: boolean;
}

const HEIGHT_MAP: Record<ProgressBarSize, number> = {
  sm: 5,
  md: 8,
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  tone = 'accent',
  size = 'md',
  label,
  showValue = false,
  style,
  ...props
}) => {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.max(0, Math.min(value, safeMax));
  const percent = Math.round((clampedValue / safeMax) * 100);
  const fillColor = tone === 'accent' ? theme.colors.accent.teal : theme.colors.tone[tone].text;
  const height = HEIGHT_MAP[size];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%', fontFamily: theme.typography.fontFamily, ...style }}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: theme.typography.sizes.xs }}>
          <span style={{ color: theme.colors.text.secondary, fontWeight: theme.typography.weights.medium }}>{label}</span>
          {showValue && (
            <span style={{ color: theme.colors.text.muted, fontFamily: theme.typography.fontMono }}>{percent}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label}
        style={{
          width: '100%',
          height,
          borderRadius: theme.radii.full,
          background: theme.colors.bg.secondary,
          border: `1px solid ${theme.colors.border.subtle}`,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
        {...props}
      >
        <div
          style={{
            width: `${percent}%`,
            height: '100%',
            borderRadius: theme.radii.full,
            background: fillColor,
            transition: 'width 0.2s ease',
          }}
        />
      </div>
    </div>
  );
};

ProgressBar.displayName = 'ProgressBar';
