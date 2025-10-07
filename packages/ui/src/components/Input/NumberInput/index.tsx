import React from 'react';
import type { InputNumberProps as AntdInputNumberProps } from 'antd';
import { InputNumber as AntdInputNumber } from 'antd';

import { InputProps } from '../Input.type';
import { cn } from '@/lib';

export type NumberInputProps = InputProps<number> & AntdInputNumberProps;

export const NumberInput: React.FC<NumberInputProps> = ({ value, onChange, className, ...props }) => {
  return (
    <AntdInputNumber
      className={cn(
        'w-full [&_.ant-input-number-input]:h-10 [&_.ant-input-number-input]:text-sm',
        '[&.ant-input-number]:rounded-lg [&.ant-input-number]:border-gray-300 [&.ant-input-number]:shadow-sm',
        '[&.ant-input-number:hover]:border-gray-400',
        '[&.ant-input-number-focused]:border-blue-500 [&.ant-input-number-focused]:shadow-[0_0_0_2px_rgba(59,130,246,0.2)]',
        '[&.ant-input-number-disabled]:bg-gray-50 [&.ant-input-number-disabled]:border-gray-200',
        className,
      )}
      value={value}
      onChange={(e) => onChange?.(e)}
      {...props}
    ></AntdInputNumber>
  );
};
