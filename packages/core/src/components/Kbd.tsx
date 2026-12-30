import React from 'react';
import { theme } from '../styles/theme';

export type KbdProps = React.HTMLAttributes<HTMLElement>;

export const Kbd: React.FC<KbdProps> = ({ style, children, ...props }) => {
  return (
    <kbd
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1px 5px',
        minWidth: 18,
        fontFamily: theme.typography.fontMono,
        fontSize: theme.typography.sizes.xs,
        fontWeight: theme.typography.weights.medium,
        lineHeight: 1.35,
        color: theme.colors.text.secondary,
        background: theme.colors.bg.secondary,
        border: `1px solid ${theme.colors.border.strong}`,
        borderBottomWidth: 2,
        borderRadius: theme.radii.sm,
        boxSizing: 'border-box',
        ...style,
      }}
      {...props}
    >
      {children}
    </kbd>
  );
};

Kbd.displayName = 'Kbd';
