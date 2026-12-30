import React from 'react';
import { theme } from '../styles/theme';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
  placement?: TooltipPlacement;
  disabled?: boolean;
  style?: React.CSSProperties;
}

const PLACEMENT_STYLES: Record<TooltipPlacement, React.CSSProperties> = {
  top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 6 },
  bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 6 },
  left: { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: 6 },
  right: { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: 6 },
};

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = 'top',
  disabled = false,
  style,
}) => {
  const [open, setOpen] = React.useState(false);
  const tooltipId = React.useId();
  const visible = open && !disabled && content !== null && content !== undefined;

  return (
    <span
      aria-describedby={visible ? tooltipId : undefined}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        ...style,
      }}
    >
      {children}
      {visible && (
        <span
          id={tooltipId}
          role="tooltip"
          style={{
            position: 'absolute',
            zIndex: theme.zIndex.tooltip,
            padding: '4px 8px',
            borderRadius: theme.radii.sm,
            background: theme.colors.text.primary,
            color: theme.colors.text.inverse,
            fontFamily: theme.typography.fontFamily,
            fontSize: theme.typography.sizes.xs,
            lineHeight: 1.35,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            boxShadow: theme.shadows.elevated,
            ...PLACEMENT_STYLES[placement],
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
};

Tooltip.displayName = 'Tooltip';
