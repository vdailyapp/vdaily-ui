import React from 'react';

import { InputProps } from '../Input.type';

export type RadioInputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> &
  InputProps<string> & {
    options: { label: string; value: string }[];
  };

export const RadioInput: React.FC<RadioInputProps> = ({ value, onChange, options, ...props }) => {
  return (
    <div className="flex flex-row items-center space-x-3" {...props}>
      {options?.map((option) => (
        <label className="flex flex-row space-x-1" key={option.value}>
          <input
            type="radio"
            checked={value === option.value}
            onChange={() => onChange?.(option.value)}
            value={option.value}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
};
