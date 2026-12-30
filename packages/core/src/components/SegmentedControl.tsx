import React from 'react';
import { theme } from '../styles/theme';

export interface SegmentedOption<T extends string | number> {
  label: string;
  value: T;
  disabled?: boolean;
}

export type SegmentedControlSize = 'sm' | 'md';

export interface SegmentedControlProps<T extends string | number> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: SegmentedControlSize;
  fullWidth?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  size = 'md',
  fullWidth = false,
  className,
  style,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: SegmentedControlProps<T>) {
  const groupRef = React.useRef<HTMLDivElement | null>(null);
  const selectedIndex = options.findIndex((opt) => opt.value === value);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!groupRef.current) return;
    const radios = Array.from(
      groupRef.current.querySelectorAll<HTMLButtonElement>('[role="radio"]:not([disabled])')
    );
    if (radios.length === 0) return;

    const activeIdx = radios.findIndex((el) => el === document.activeElement);
    const currentIdx = activeIdx >= 0 ? activeIdx : 0;
    let nextIdx: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIdx = (currentIdx + 1) % radios.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIdx = (currentIdx - 1 + radios.length) % radios.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = radios.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = radios[nextIdx];
      target.focus();
      const rawIdx = Number(target.dataset.index);
      const nextOption = options[rawIdx];
      if (nextOption && !nextOption.disabled) {
        onChange(nextOption.value);
      }
    }
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onKeyDown={handleKeyDown}
      className={className}
      style={{
        display: fullWidth ? 'grid' : 'inline-grid',
        gridAutoFlow: 'column',
        gridAutoColumns: fullWidth ? 'minmax(0, 1fr)' : 'auto',
        gap: 4,
        padding: 4,
        borderRadius: theme.radii.lg,
        border: `1px solid ${theme.colors.border.subtle}`,
        background: theme.colors.bg.secondary,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {options.map((option, idx) => {
        const active = option.value === value;
        const focusable = active || (selectedIndex === -1 && idx === 0);
        return (
          <button
            key={String(option.value)}
            type="button"
            role="radio"
            aria-checked={active}
            data-state={active ? 'checked' : 'unchecked'}
            data-index={idx}
            tabIndex={focusable ? 0 : -1}
            disabled={option.disabled}
            onClick={() => !option.disabled && onChange(option.value)}
            style={{
              padding: size === 'sm' ? '5px 10px' : '7px 14px',
              borderRadius: theme.radii.md,
              border: `1px solid ${active ? theme.colors.border.subtle : 'transparent'}`,
              background: active ? theme.colors.bg.surface : 'transparent',
              color: active ? theme.colors.text.primary : theme.colors.text.secondary,
              fontSize: size === 'sm' ? theme.typography.sizes.sm : theme.typography.sizes.base,
              fontWeight: active ? theme.typography.weights.semibold : theme.typography.weights.medium,
              boxShadow: active ? theme.shadows.card : 'none',
              cursor: option.disabled ? 'not-allowed' : 'pointer',
              opacity: option.disabled ? 0.5 : 1,
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

SegmentedControl.displayName = 'SegmentedControl';
