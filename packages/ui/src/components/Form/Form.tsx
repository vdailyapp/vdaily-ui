import { zodResolver } from '@hookform/resolvers/zod';
import { PropsWithChildren, RefObject, useEffect, useImperativeHandle } from 'react';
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

import { SubmitterButton, SubmitterButtonProps } from '../Button';

import { Field } from './Field';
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
    renderSubmitButton?: (props: SubmitterButtonProps) => React.ReactNode;
    showSubmitButton?: boolean;
    gap?: string;
    containerClassName?: string;
  };

export const Form = <T extends FieldValues>({
  children,
  className,
  onSubmit,
  onError,
  ref,
  validationSchema,
  onChange,
  renderSubmitButton,
  showSubmitButton,
  gap = 'gap-4',
  containerClassName,
  layout = 'vertical',
  ...config
}: FormProps<T>) => {
  const methods = useForm<T>({
    reValidateMode: 'onSubmit',
    ...(!!validationSchema && { resolver: zodResolver(validationSchema) }),
    ...config,
  });

  const { reset, watch } = methods;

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

  return (
    <FormProvider<T> {...methods}>
      <div className={className}>
        <div className={`flex flex-col ${gap} ${containerClassName || ''}`}>
          {children}
        </div>
        {(renderSubmitButton || showSubmitButton) && (
          <div className={`mt-6 flex flex-col sm:flex-row ${gap} justify-end`}>
            {renderSubmitButton ? (
              renderSubmitButton({
                okTitle: 'Submit',
                cancelTitle: 'Clear',
                onOk: handleSubmit,
                onCancel: reset,
              })
            ) : showSubmitButton ? (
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
            ) : null}
          </div>
        )}
      </div>
    </FormProvider>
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
