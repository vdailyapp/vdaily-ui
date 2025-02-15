import React from 'react';
import type { InputNumberProps as AntdInputNumberProps } from 'antd';
import { InputNumber as AntdInputNumber } from 'antd';

import { InputProps } from '../Input.type';
import { cn } from '@/lib';

export type NumberInputProps = InputProps<number> & AntdInputNumberProps;

export const NumberInput: React.FC<NumberInputProps> = ({ value, onChange, className, ...props }) => {
  return (
    <AntdInputNumber
      className={cn('w-full bg-red-100', className)}
      value={value}
      onChange={(e) => onChange?.(e)}
      {...props}
    ></AntdInputNumber>
  );
};
