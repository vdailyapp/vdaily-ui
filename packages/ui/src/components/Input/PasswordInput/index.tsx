import React from 'react';

import { cn } from '../../utils';
import { InputProps } from '../Input.type';

export type PasswordInputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> &
  InputProps<string>;

export const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChange,
  className,
  ...props
}) => {
  return (
    <input
      value={value ?? ''}
      type="password"
      onChange={(e) => onChange?.(e.target.value)}
      className={cn(
        'h-[42px] w-full rounded-md border border-gray-200 px-3 py-1 outline-none focus:border-gray-400',
        className,
      )}
      {...props}
    />
  );
};
