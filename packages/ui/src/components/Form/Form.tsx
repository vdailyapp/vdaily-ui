import React, { PropsWithChildren, RefObject, useEffect, useImperativeHandle } from 'react';
import {
  FieldErrors,
  FieldValues,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
  useFormContext,
  UseFormProps,
  UseFormReturn,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { SubmitterButton } from '../Button';

import { Field } from './Field';
import { Card } from '../Card';
import { FormRef } from './Form.types';

export type FormProps<T extends FieldValues> = PropsWithChildren &
  UseFormProps<T> & {
    className?: string;
    onSubmit?: (data: T) => void;
    onError?: (errors: FieldErrors<T>) => void;
    ref?: RefObject<FormRef>;
    validationSchema?: any;
    layout?: 'horizontal' | 'vertical';
    onChange?: (data: T, form?: UseFormReturn<T>) => void;
  };

export const Form = <T extends FieldValues>({
  children,
  className,
  onSubmit,
  onError,
  ref,
  validationSchema,
  onChange,
  ...config
}: FormProps<T>) => {
  const methods = useForm<T>({
    reValidateMode: 'onSubmit',
    ...(!!validationSchema && { resolver: zodResolver(validationSchema) }),
    ...config,
  });

  const { reset, watch } = methods;

  // Add watch effect for onChange
  useEffect(() => {
    if (onChange) {
      const subscription = watch((value) => {
        onChange(value as T, methods);
      });
      return () => subscription.unsubscribe();
    }
  }, [watch, onChange, methods]);

  const handleSubmit = () => {
    methods.handleSubmit((data) => {
      if (onSubmit) onSubmit(data);
    })();
  };

  useImperativeHandle(ref, () => ({
    handleSubmit,
  }));

  useEffect(() => {
    // Find all labels
    const labels = document.querySelectorAll('.form-label');
    // Get the widest label width
    let maxWidth = 0;
    labels.forEach((label) => {
      const labelWidth = label.offsetWidth;
      if (labelWidth > maxWidth) {
        maxWidth = labelWidth;
      }
    });
    // Set all labels to the widest width
    labels.forEach((label) => {
      label.style.width = `${maxWidth}px`;
    });
  }, []);

  return (
    <Card>
      <FormProvider<T> {...methods}>
        {children}
        <SubmitterButton
          okTitle="Submit"
          cancelTitle="Clear"
          onOk={() => {
            handleSubmit();
          }}
          onCancel={() => {
            reset();
          }}
        />
      </FormProvider>
    </Card>
  );
};

export type SubmitProps<T extends FieldValues> = PropsWithChildren & {
  onSubmit: SubmitHandler<T>;
  onError?: SubmitErrorHandler<T>;
};

export const Submit = <T extends FieldValues>({ children, onSubmit, onError }: SubmitProps<T>) => {
  const { handleSubmit } = useFormContext<T>();
  return <div onClick={() => handleSubmit(onSubmit, onError)()}>{children}</div>;
};

Form.Item = Field;
Form.useForm = useForm;
Form.Submit = Submit;
