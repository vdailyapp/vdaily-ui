import React, { useEffect, useState } from 'react';
import { DatePicker, type DatePickerProps } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { cn } from '../../utils';
import { antdDatePickerClass } from '../inputStyles';

export type DateTimeInputProps = Omit<DatePickerProps, 'value' | 'onChange' | 'onOk'> & {
  value?: DatePickerProps['value'] | string | null;
  dateFormat?: string;
  onOk?: (date: Dayjs | null) => void;
  onChange?: (value: string | null) => void;
};

const toDayjs = (value: DateTimeInputProps['value'], format: string): Dayjs | null => {
  if (!value) return null;
  return dayjs.isDayjs(value) ? value : dayjs(value as string, format);
};

export const DateTimeInput: React.FC<DateTimeInputProps> = ({
  value,
  onChange,
  dateFormat = 'MM/DD/YYYY HH:mm:ss',
  className,
  ...props
}) => {
  const [innerValue, setInnerValue] = useState<Dayjs | null>(() => toDayjs(value, dateFormat));

  useEffect(() => {
    if (value === undefined) return;
    setInnerValue(toDayjs(value, dateFormat));
  }, [value, dateFormat]);

  return (
    <DatePicker
      value={innerValue}
      onChange={(date: Dayjs | null) => {
        setInnerValue(date);
        onChange?.(date ? date.format(dateFormat) : null);
      }}
      className={cn(antdDatePickerClass, className)}
      format={dateFormat}
      showTime
      {...props}
    />
  );
};
