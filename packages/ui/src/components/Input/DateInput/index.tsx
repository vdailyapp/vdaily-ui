import React, { ComponentProps } from 'react';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { InputProps } from '../Input.type';

export type DateInputProps = Omit<ComponentProps<typeof DatePicker>, 'value' | 'onChange' | 'maxDate' | 'minDate'> & {
  dateFormat?: string;
  maxDate?: string;
  minDate?: string;
} & InputProps<string>;

export const DateInput: React.FC<DateInputProps> = ({
  value,
  onChange,
  dateFormat = 'DD/MM/YYYY',
  maxDate,
  minDate,
  className,
  ...props
}) => {
  return (
    <DatePicker
      size="large"
      className={className}
      value={value ? dayjs(value, dateFormat) : null}
      onChange={(value) => {
        onChange?.(dayjs(value).format(dateFormat));
      }}
      format={(value) => (value ? dayjs(value).format(dateFormat) : '')}
      maxDate={maxDate ? dayjs(maxDate, dateFormat) : undefined}
      minDate={minDate ? dayjs(minDate, dateFormat) : undefined}
      {...props}
    />
  );
};
