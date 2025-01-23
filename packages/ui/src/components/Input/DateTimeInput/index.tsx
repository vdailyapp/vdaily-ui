import React, { ComponentProps, useEffect, useState } from 'react';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

export type DateTimeInputProps = ComponentProps<typeof DatePicker> & {
  dateFormat?: string;
  onChange?: (value: string) => void;
};

export const DateTimeInput: React.FC<DateTimeInputProps> = ({
  value,
  onChange,
  dateFormat = 'MM/DD/YYYY HH:mm:ss',
  ...props
}) => {
  const [innerValue, setInnerValue] = useState<any>(value ? dayjs(value, dateFormat) : null);

  useEffect(() => {
    onChange?.(innerValue ? innerValue.format(dateFormat) : null);
  }, [innerValue]);

  return (
    <DatePicker
      value={innerValue}
      onChange={(date) => {
        setInnerValue(date);
      }}
      format={(value) => (value ? dayjs(value).format(dateFormat) : '')}
      style={{ width: '100%', height: '42px' }}
      showTime
      {...props}
    />
  );
};
