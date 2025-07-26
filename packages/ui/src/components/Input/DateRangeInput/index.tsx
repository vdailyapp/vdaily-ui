import React, { useEffect, useState } from 'react';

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
  const fromDate = valueProps?.[0] ? valueProps?.[0] : '';
  const toDate = valueProps?.[1] ? valueProps[1] : '';

  return (
    <div className={cn('flex flex-row items-center space-x-2', className)}>
      <span className="label">Từ</span>
      <DateInput
        value={fromDate}
        maxDate={toDate}
        onChange={(date) => {
          onChange?.([date, toDate]);
        }}
        className="date-picker"
        format={dateFormat}
        disabled={disableFormDate}
      />
      <span className="label">Đến</span>
      <DateInput
        value={toDate}
        minDate={fromDate}
        onChange={(date) => {
          onChange?.([fromDate, date]);
        }}
        className="date-picker"
        format={dateFormat}
        disabled={disableToDate}
      />
    </div>
  );
};
