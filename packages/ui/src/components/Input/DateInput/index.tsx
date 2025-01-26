import React, { ComponentProps } from 'react';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';

export type DateInputProps = ComponentProps<typeof DatePicker> & {
  dateFormat?: string;
};

export const DateInput: React.FC<DateInputProps> = ({ value, onChange, dateFormat = 'DD/MM/YYYY', ...props }) => {
  return (
    <DatePicker
      size="large"
      value={value ? dayjs(value, dateFormat) : null}
      onChange={onChange}
      format={(value) => (value ? dayjs(value).format('DD/MM/YYYY') : '')}
      style={{ width: '100%' }}
      {...props}
    />
  );
};
