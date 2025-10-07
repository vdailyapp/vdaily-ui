import React, { ComponentProps } from 'react';
import { Select } from 'antd';

import { cn } from '../../utils';

export type SelectInputProps = Omit<ComponentProps<typeof Select>, 'onChange'> & {
  onChange?: (value: any) => void;
};

export const SelectInput: React.FC<SelectInputProps> = ({
  value,
  onChange,
  options,
  className,
  ...props
}) => {
  return (
    <Select
      allowClear
      value={value}
      onChange={(data: any) => {
        onChange?.(data);
      }}
      options={options}
      className={cn(
        'w-full [&_.ant-select-selector]:min-h-[2.5rem] [&_.ant-select-selector]:rounded-lg',
        '[&_.ant-select-selector]:border-gray-300 [&_.ant-select-selector]:shadow-sm',
        '[&_.ant-select-selector:hover]:border-gray-400',
        '[&.ant-select-focused_.ant-select-selector]:border-blue-500',
        '[&.ant-select-focused_.ant-select-selector]:shadow-[0_0_0_2px_rgba(59,130,246,0.2)]',
        '[&.ant-select-disabled_.ant-select-selector]:bg-gray-50',
        className,
      )}
      {...props}
    ></Select>
  );
};
