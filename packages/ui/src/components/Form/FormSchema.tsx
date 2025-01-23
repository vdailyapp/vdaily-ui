import React, { forwardRef, useMemo } from 'react';
import { ControllerProps, FieldValues } from 'react-hook-form';
import { z, ZodSchema } from 'zod';

import { Codemirror } from '../Input';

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
import { FormType } from './Form.types';

export type FormConfig = {
  label?: string;
  name: string;
  type?: FormType;
  defaultValue?: any;
  rules?: ControllerProps['rules'];
  inputProps?: any;
  render?: (item: FormConfig) => React.ReactNode;
  InputComponent?: React.ElementType;
  schema?: ZodSchema;
  layout?: 'horizontal' | 'vertical' | 'inline';
};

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
};

export const FormSchema = forwardRef(function FormSchema<T extends FieldValues>(
  { config, layout, ...props }: FormSchemaProps<T>,
  ref,
) {
  const schema = useMemo(() => {
    return z.object(Object.fromEntries(config.map((item) => [item.name, item.schema ?? z.any()])));
  }, [config]);

  const renderInput = (item: FormConfig) => {
    const Component = formTypeToComponent[item.type ?? FormType.Text] || TextInput;
    return <Component {...item.inputProps} />;
  };

  return (
    <Form ref={ref} validationSchema={schema} {...props}>
      <div className="w-full space-y-2">
        {config?.map((item) => (
          <Field
            defaultValue={item.defaultValue}
            key={item.name}
            name={item.name}
            label={item.label}
            rules={item.rules}
            layout={layout}
          >
            {item.render ? item.render(item) : renderInput(item)}
          </Field>
        ))}
      </div>
    </Form>
  );
});
