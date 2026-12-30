import React from 'react';
import { theme } from '../styles/theme';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: SwitchSize;
  id?: string;
  name?: string;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
}

const TRACK_SIZES: Record<SwitchSize, { width: number; height: number; thumb: number; pad: number }> = {
  sm: { width: 32, height: 18, thumb: 14, pad: 2 },
  md: { width: 40, height: 22, thumb: 18, pad: 2 },
};

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onCheckedChange,
  disabled = false,
  label,
  description,
  size = 'md',
  id,
  name,
  className,
  style,
  'aria-label': ariaLabel,
}) => {
  const generatedId = React.useId();
  const switchId = id || generatedId;
  const descId = description ? `${switchId}-desc` : undefined;
  const dims = TRACK_SIZES[size];
  const translateX = checked ? dims.width - dims.thumb - dims.pad * 2 : 0;

  const handleToggle = () => {
    if (!disabled) onCheckedChange(!checked);
  };

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'flex-start',
        gap: 10,
        userSelect: 'none',
        opacity: disabled ? 0.55 : 1,
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      <button
        type="button"
        role="switch"
        id={switchId}
        name={name}
        aria-checked={checked}
        aria-label={ariaLabel}
        aria-describedby={descId}
        data-state={checked ? 'checked' : 'unchecked'}
        disabled={disabled}
        onClick={handleToggle}
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          width: dims.width,
          height: dims.height,
          padding: dims.pad,
          borderRadius: theme.radii.full,
          border: `1px solid ${checked ? theme.colors.accent.tealDark : theme.colors.border.strong}`,
          background: checked ? theme.colors.accent.teal : theme.colors.bg.muted,
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'background 0.16s ease, border-color 0.16s ease',
          flexShrink: 0,
          boxSizing: 'border-box',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            display: 'block',
            width: dims.thumb,
            height: dims.thumb,
            borderRadius: '50%',
            background: theme.colors.bg.surface,
            boxShadow: '0 1px 2px rgba(43, 42, 40, 0.18)',
            transform: `translateX(${translateX}px)`,
            transition: 'transform 0.16s ease',
          }}
        />
      </button>
      {(label || description) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {label && (
            <label
              htmlFor={switchId}
              style={{
                fontSize: theme.typography.sizes.base,
                fontWeight: theme.typography.weights.medium,
                color: theme.colors.text.primary,
                cursor: disabled ? 'not-allowed' : 'pointer',
                lineHeight: 1.35,
              }}
            >
              {label}
            </label>
          )}
          {description && (
            <span id={descId} style={{ fontSize: theme.typography.sizes.xs, color: theme.colors.text.muted, lineHeight: 1.4 }}>
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

Switch.displayName = 'Switch';
