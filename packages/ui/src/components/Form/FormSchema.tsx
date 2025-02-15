import { useMemo } from 'react';
import { FieldValues } from 'react-hook-form';
import { z } from 'zod';

import { AvatarInput, Codemirror } from '../Input';

import {
  CheckBoxInput,
  DateInput,
  DateRangeInput,
  DateTimeInput,
  FileInput,
  MonthYearInput,
  NumberInput,
  PasswordInput,
  RadioInput,
  SelectInput,
  SwitchInput,
  TextInput,
} from '../Input';

import { Field } from './Field';
import { Form, FormProps } from './Form';
import { FormConfig, FormType } from './Form.types';

export type FormSchemaProps<T extends FieldValues> = FormProps<T> & {
  config: FormConfig[];
};

export const formTypeToComponent = {
  [FormType.Text]: TextInput,
  [FormType.Number]: NumberInput,
  [FormType.Date]: DateInput,
  [FormType.DateRange]: DateRangeInput,
  [FormType.MonthYear]: MonthYearInput,
  [FormType.Select]: SelectInput,
  [FormType.Checkbox]: CheckBoxInput,
  [FormType.Radio]: RadioInput,
  [FormType.Switch]: SwitchInput,
  [FormType.File]: FileInput,
  [FormType.Markdown]: TextInput,
  [FormType.DateTime]: DateTimeInput,
  [FormType.Code]: Codemirror,
  [FormType.Password]: PasswordInput,
  [FormType.Avatar]: AvatarInput,
};

export const FormSchema = <T extends FieldValues>({ config, layout, ...props }: FormSchemaProps<T>) => {
  const renderInput = (item: FormConfig) => {
    const Component = formTypeToComponent[item.type ?? FormType.Text] || TextInput;
    return <Component {...item.inputProps} />;
  };

  return (
    <Form {...props}>
      <div className="w-full space-y-2">
        {config?.map((item) => (
          <Field
            defaultValue={item.defaultValue}
            key={item.name}
            name={item.name}
            label={item.label}
            rules={item.rules}
            layout={layout}
            onChange={item.onChange}
            depsFields={item.depsFields}
            onDepsChange={item.onDepsChange}
          >
            {item.render ? item.render(item) : renderInput(item)}
          </Field>
        ))}
      </div>
    </Form>
  );
};
