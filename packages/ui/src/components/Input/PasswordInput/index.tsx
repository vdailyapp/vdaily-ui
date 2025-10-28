import React from 'react';

import { cn } from '../../utils';
import { InputProps } from '../Input.type';

export type PasswordInputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> &
  InputProps<string>;

export const PasswordInput = ({ value, onChange, className, disabled, ...props }: PasswordInputProps) => {
  return (
    <input
      value={value ?? ''}
      type="password"
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      className={cn(
        'h-10 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 shadow-sm',
        'placeholder:text-gray-400',
        'transition-all duration-200 ease-in-out',
        'hover:border-gray-400',
        'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
        'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:border-gray-200',
        className,
      )}
      {...props}
    />
  );
};
