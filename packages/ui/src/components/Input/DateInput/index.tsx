import React from 'react';
import { DatePicker, type DatePickerProps } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { InputProps } from '../Input.type';
import { cn } from '../../utils';
import { antdDatePickerClass } from '../inputStyles';

export type DateInputProps = Omit<DatePickerProps, 'value' | 'onChange' | 'onOk' | 'maxDate' | 'minDate'> & {
  dateFormat?: string;
  onOk?: (date: Dayjs | null) => void;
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
      className={cn(antdDatePickerClass, className)}
      value={value ? dayjs(value, dateFormat) : null}
      onChange={(date: Dayjs | null) => {
        onChange?.(date ? date.format(dateFormat) : '');
      }}
      format={dateFormat}
      maxDate={maxDate ? dayjs(maxDate, dateFormat) : undefined}
      minDate={minDate ? dayjs(minDate, dateFormat) : undefined}
      {...props}
    />
  );
};
