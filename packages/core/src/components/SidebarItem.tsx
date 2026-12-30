import React from 'react';
import { theme } from '../styles/theme';

export interface SidebarItemProps {
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  count?: number | string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  icon,
  active = false,
  count,
  disabled = false,
  className,
  style,
  onClick,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={className}
      onClick={disabled ? undefined : onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-current={active ? 'page' : undefined}
      aria-disabled={disabled || undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 10px',
        borderRadius: theme.radii.md,
        background: active ? theme.colors.bg.surface : 'transparent',
        color: active ? theme.colors.accent.teal : theme.colors.text.primary,
        fontWeight: active ? theme.typography.weights.semibold : theme.typography.weights.regular,
        fontSize: theme.typography.sizes.base,
        fontFamily: theme.typography.fontFamily,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        userSelect: 'none',
        transition: 'background 0.1s ease',
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {icon && (
          <span
            aria-hidden="true"
            style={{
              display: 'flex',
              alignItems: 'center',
              color: active ? theme.colors.accent.teal : theme.colors.text.primary,
            }}
          >
            {icon}
          </span>
        )}
        <span>{label}</span>
      </div>
      {count !== undefined && (
        <span
          style={{
            fontSize: theme.typography.sizes.xs,
            padding: '1px 6px',
            borderRadius: theme.radii.full,
            background: active ? theme.colors.accent.tealLight : theme.colors.bg.secondary,
            color: active ? theme.colors.accent.teal : theme.colors.text.muted,
          }}
        >
          {count}
        </span>
      )}
    </div>
  );
};
