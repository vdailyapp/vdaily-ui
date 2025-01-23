import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';

import { cn } from '../../utils';
import { DateInput } from '../DateInput';

type DateRange = [string, string];

export type DateRangeInputProps = {
  value?: DateRange;
  onChange?: (value: DateRange) => void;
  disableFormDate?: boolean;
  disableToDate?: boolean;
  dateFormat?: string;
  className?: string;
};

export const DateRangeInput: React.FC<DateRangeInputProps> = ({
  value: valueProps,
  onChange,
  disableFormDate,
  disableToDate,
  className,
  dateFormat = 'DD/MM/YYYY',
}) => {
  const [value, setValue] = useState<any>(
    valueProps?.map((date: any) => (date ? dayjs(date, dateFormat) : null)),
  );
  useEffect(() => {
    onChange?.((value || [null, null]).map((date: any) => (date ? date.format(dateFormat) : null)));
  }, [value]);

  return (
    <div className={cn('flex flex-row items-center space-x-2', className)}>
      <span className="label">Từ</span>
      <DateInput
        value={value?.[0]}
        maxDate={value?.[1]}
        onChange={(date) => {
          setValue((prev: any) => [date, prev?.[1] ?? null]);
        }}
        className="date-picker"
        format={dateFormat}
        style={{
          width: '100%',
        }}
        disabled={disableFormDate}
      />
      <span className="label">Đến</span>
      <DateInput
        value={value?.[1]}
        minDate={value?.[0]}
        onChange={(date) => {
          setValue((prev: any) => [prev?.[0] ?? null, date]);
        }}
        className="date-picker"
        format={dateFormat}
        style={{
          width: '100%',
        }}
        disabled={disableToDate}
      />
    </div>
  );
};
