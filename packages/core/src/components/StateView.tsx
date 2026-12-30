import React from 'react';
import { theme } from '../styles/theme';
import { Button } from './Button';
import { Spinner } from './Spinner';

export type StateViewVariant = 'loading' | 'empty' | 'error' | 'forbidden' | 'not_found';

export interface StateViewProps {
  variant: StateViewVariant;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  retryLabel?: string;
  onRetry?: () => void;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_TITLES: Record<StateViewVariant, string> = {
  loading: 'Loading…',
  empty: 'No data',
  error: 'Something went wrong',
  forbidden: 'Access denied',
  not_found: 'Not found',
};

export const StateView: React.FC<StateViewProps> = ({
  variant,
  title,
  description,
  icon,
  actionLabel,
  onAction,
  retryLabel = 'Retry',
  onRetry,
  children,
  className,
  style,
}) => {
  const resolvedTitle = title ?? DEFAULT_TITLES[variant];
  const isErrorTone = variant === 'error' || variant === 'forbidden';
  const role = variant === 'loading' ? 'status' : isErrorTone ? 'alert' : 'region';
  const borderColor = isErrorTone ? theme.colors.state.conflict.border : theme.colors.border.subtle;
  const background = isErrorTone ? theme.colors.state.conflict.bg : theme.colors.bg.surface;

  return (
    <div
      role={role}
      aria-live={variant === 'loading' ? 'polite' : undefined}
      aria-busy={variant === 'loading' ? true : undefined}
      aria-label={role === 'region' || variant === 'loading' ? resolvedTitle : undefined}
      className={className}
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '36px 24px',
        gap: 10,
        borderRadius: theme.radii.lg,
        border: variant === 'empty' ? `1px dashed ${borderColor}` : `1px solid ${borderColor}`,
        background,
        fontFamily: theme.typography.fontFamily,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {variant === 'loading' ? (
        <Spinner size="md" label={resolvedTitle} />
      ) : icon ? (
        <span aria-hidden="true" style={{ display: 'inline-flex', color: theme.colors.text.muted }}>
          {icon}
        </span>
      ) : null}
      <div
        style={{
          fontSize: theme.typography.sizes.md,
          fontWeight: theme.typography.weights.semibold,
          color: isErrorTone ? theme.colors.state.conflict.text : theme.colors.text.primary,
        }}
      >
        {resolvedTitle}
      </div>
      {description && (
        <div
          style={{
            maxWidth: 380,
            fontSize: theme.typography.sizes.sm,
            color: theme.colors.text.secondary,
            lineHeight: 1.5,
          }}
        >
          {description}
        </div>
      )}
      {(onRetry || (onAction && actionLabel)) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
          {onRetry && (
            <Button variant="secondary" size="sm" onClick={onRetry}>
              {retryLabel}
            </Button>
          )}
          {onAction && actionLabel && (
            <Button variant="primary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

StateView.displayName = 'StateView';
