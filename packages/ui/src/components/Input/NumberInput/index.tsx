import React from 'react';
import type { InputNumberProps as AntdInputNumberProps } from 'antd';
import { InputNumber as AntdInputNumber } from 'antd';

import { InputProps } from '../Input.type';

export type NumberInputProps = InputProps<number> & AntdInputNumberProps;

export const NumberInput: React.FC<NumberInputProps> = ({ value, onChange, ...props }) => {
  return (
    <AntdInputNumber
      className="w-full"
      value={value}
      onChange={(e) => onChange?.(e)}
      {...props}
    ></AntdInputNumber>
  );
};
