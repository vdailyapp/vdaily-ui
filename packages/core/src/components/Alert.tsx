import React from 'react';
import { theme, type Tone } from '../styles/theme';

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: Tone;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  banner?: boolean;
}

export const Alert: React.FC<AlertProps> = ({
  tone = 'neutral',
  icon,
  action,
  banner = false,
  role,
  'aria-live': ariaLive,
  style,
  children,
  ...props
}) => {
  const palette = theme.colors.tone[tone];
  const resolvedRole = role ?? (tone === 'danger' ? 'alert' : 'status');
  const resolvedLive = ariaLive ?? (tone === 'danger' ? 'assertive' : 'polite');

  return (
    <div
      role={resolvedRole}
      aria-live={resolvedLive}
      style={{
        display: 'flex',
        alignItems: banner ? 'center' : 'flex-start',
        justifyContent: 'space-between',
        gap: 12,
        padding: banner ? '8px 16px' : '12px 14px',
        fontSize: theme.typography.sizes.sm,
        fontFamily: theme.typography.fontFamily,
        lineHeight: 1.45,
        background: palette.bg,
        color: palette.text,
        border: banner ? 'none' : `1px solid ${palette.border}`,
        borderBottom: `1px solid ${palette.border}`,
        borderRadius: banner ? 0 : theme.radii.md,
        boxSizing: 'border-box',
        ...style,
      }}
      {...props}
    >
      <div style={{ display: 'flex', alignItems: banner ? 'center' : 'flex-start', gap: 8, minWidth: 0 }}>
        {icon && (
          <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
            {icon}
          </span>
        )}
        <div style={{ minWidth: 0 }}>{children}</div>
      </div>
      {action && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {action}
        </div>
      )}
    </div>
  );
};

Alert.displayName = 'Alert';
