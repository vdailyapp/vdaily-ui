import React, { PropsWithChildren } from 'react';

import { useThemeProps } from '../hooks/use-theme-props';
import { cn } from '../utils';

type ButtonProps = PropsWithChildren &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    disabled?: boolean;
    title?: string;
    variant?: 'primary' | 'secondary' | 'ghost';
  };

export const Button: React.FC<ButtonProps> = (props) => {
  const { children, disabled, title, className, ...res } = useThemeProps({
    name: 'Button',
    props: { ...props },
  });

  return (
    <button
      className={cn(
        `center flex h-10 items-center whitespace-nowrap rounded-2xl px-3 font-semibold text-white`,
        disabled ? 'cursor-not-allowed bg-gray-300' : 'bg-gray-700 hover:bg-gray-800',
        className,
      )}
      disabled={disabled}
      {...res}
    >
      {title || children}
    </button>
  );
};
