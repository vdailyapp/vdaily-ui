import React from 'react';

import { cn } from '../../utils';
import { InputProps } from '../Input.type';
import { baseInputClass } from '../inputStyles';

export type PasswordInputProps = Omit<React.ComponentPropsWithRef<'input'>, 'value' | 'onChange'> & {
  value?: string | number;
  onChange?: InputProps<string>['onChange'];
};

export const PasswordInput = ({ value, onChange, className, disabled, ...props }: PasswordInputProps) => {
  return (
    <input
      value={value ?? ''}
      type="password"
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      className={cn(
        baseInputClass,
        className,
      )}
      {...props}
    />
  );
};
