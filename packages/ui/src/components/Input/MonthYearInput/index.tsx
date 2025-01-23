import React from 'react';
import moment from 'moment';

import { SelectInput } from '../SelectInput';

export type MonthYearValueType = {
  month?: number;
  year: number;
};

export type MonthYearInputProps = {
  value?: MonthYearValueType;
  onChange?: (value: MonthYearValueType) => void;
  minYear?: number;
  maxYear?: number;
  hideLabel?: boolean;
  isHideMonth?: boolean;
};

// create month options
const monthOptions = Array.from({ length: 12 }, (_, index) => ({
  label: `Tháng ${index + 1}`,
  value: index + 1,
}));

// create year options
const yearOptions = (minYear?: number, maxYear?: number) => {
  const currentYear = new Date().getFullYear();
  const startYear = minYear ?? currentYear - 10;
  const endYear = maxYear ?? currentYear;

  const years = [];
  for (let i = startYear; i <= endYear; i++) {
    years.push({
      label: `Năm ${i}`,
      value: i,
    });
  }
  return years;
};
export const MonthYearInput: React.FC<MonthYearInputProps> = ({
  value,
  onChange,
  minYear = new Date().getFullYear() - 10,
  maxYear = new Date().getFullYear(),
  hideLabel,
  isHideMonth,
}) => {
  return (
    <div className="flex w-full flex-row items-center space-x-2">
      {!hideLabel && !isHideMonth && <div>Tháng</div>}
      {!isHideMonth && (
        <SelectInput
          className="w-full"
          options={monthOptions}
          value={value?.month}
          onChange={(month) => {
            onChange?.({
              month: month,
              year: value?.year ?? moment().year(),
            });
          }}
          allowClear={false}
        />
      )}

      {!hideLabel && <div>Năm</div>}
      <SelectInput
        className="w-full"
        options={yearOptions(minYear, maxYear)}
        value={value?.year}
        onChange={(year) =>
          onChange?.({
            month: value?.month ?? moment().month() + 1,
            year: year,
          })
        }
        allowClear={false}
      />
    </div>
  );
};
