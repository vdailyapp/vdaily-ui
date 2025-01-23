import React, { useEffect, useState } from 'react';

import { InputProps } from '../Input.type';

export type CheckBoxOption = {
  label: string;
  value: string;
};

export type CheckBoxInputProps = InputProps<string[]> & {
  options: CheckBoxOption[];
};

export const CheckBoxInput: React.FC<CheckBoxInputProps> = ({
  value = [],
  onChange,
  options,
  ...props
}) => {
  const [allChecked, setAllChecked] = useState(false);

  useEffect(() => {
    setAllChecked(options.length > 0 && value.length === options.length);
  }, [value, options]);

  const handleCheckAll = () => {
    const newCheckedState = !allChecked;
    setAllChecked(newCheckedState);
    onChange?.(newCheckedState ? options.map((option) => option.value) : []);
  };

  const handleOptionChange = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    onChange?.(newValue);
  };

  return (
    <div className="items-center space-x-2" {...props}>
      <label>
        <input type="checkbox" checked={allChecked} onChange={handleCheckAll} />
        {allChecked ? 'Uncheck All' : 'Check All'}
      </label>
      {options.map((option) => (
        <label key={option.value} className="space-x-[1px]">
          <input
            type="checkbox"
            checked={value.includes(option.value)}
            onChange={() => handleOptionChange(option.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  );
};
