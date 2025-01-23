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
      className={cn('w-full', className)}
      {...props}
    ></Select>
  );
};
