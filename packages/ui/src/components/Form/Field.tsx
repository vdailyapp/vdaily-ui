import React, { ComponentProps, PropsWithChildren, ReactElement, useEffect } from 'react';
import { Controller, useFormContext, UseFormReturn, useWatch } from 'react-hook-form';

import { cn } from '../utils';

export type FieldProps = Omit<ComponentProps<typeof Controller>, 'render'> & {
  label?: string;
  renderLabel?: (props: any) => ReactElement;
  renderField?: (props: any) => ReactElement;
  rounded?: number;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  inputContainerStyle?: React.CSSProperties;
  layout?: 'horizontal' | 'vertical';
  onChange?: (value: any, methods?: UseFormReturn) => void;
  depsFields?: string[];
  onDepsChange?: (value: any, methods?: UseFormReturn) => void;
  labelWidth?: string;
  gap?: string;
  errorPosition?: 'bottom' | 'inline';
};

export const Field: React.FC<PropsWithChildren<FieldProps>> = ({
  rules,
  name,
  label,
  children,
  rounded,
  containerProps,
  inputContainerStyle,
  renderLabel,
  layout = 'vertical',
  onChange: _onChange,
  depsFields,
  onDepsChange,
  labelWidth,
  gap = layout === 'horizontal' ? 'gap-4' : 'gap-2',
  errorPosition = 'bottom',
  ...props
}) => {
  const methods = useFormContext();

  const { control, setValue } = methods;

  const watchDeps = useWatch({
    control: control,
    name: depsFields ? depsFields : [],
  });

  useEffect(() => {
    if (!depsFields || depsFields.length === 0) {
      return;
    }

    const deps = watchDeps.reduce((acc, cur, index) => {
      acc[depsFields[index]] = cur;
      return acc;
    }, {});

    const res = onDepsChange?.(deps, methods);
    setValue(name, res);
  }, [watchDeps]);

  const _renderTitle = () => {
    if (renderLabel) {
      return renderLabel({ label, rules });
    }

    return (
      <div
        className={cn(
          'form-label flex-shrink-0',
          layout === 'horizontal' && labelWidth ? labelWidth : 'w-auto',
          layout === 'vertical' && 'mb-1',
        )}
      >
        <span className="text-sm font-medium leading-5 text-gray-700">
          {rules?.required === true ? (
            <>
              {label}
              <span className="ml-0.5 text-red-500">*</span>
            </>
          ) : (
            label
          )}
        </span>
      </div>
    );
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState, formState }) => {
        const inputStyle = fieldState.error
          ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
          : '';

        const handleOnChange = (value: any) => {
          onChange(value);
          _onChange?.(value, methods);
        };

        return (
          <div
            className={cn(
              'flex w-full',
              layout === 'horizontal'
                ? cn('flex-col sm:flex-row sm:items-center', gap)
                : cn('flex-col', gap),
              containerProps?.className,
            )}
            {...containerProps}
          >
            {label && _renderTitle()}

            <div className={cn('flex-1', layout === 'horizontal' && 'w-full sm:w-auto')}>
              <div className={cn('relative', inputContainerStyle)}>
                {React.Children.map(children, (child) => {
                  if (React.isValidElement(child)) {
                    const { className, ...resProps } = child.props;
                    return React.cloneElement(child as ReactElement, {
                      onChange: handleOnChange,
                      onBlur,
                      value,
                      className: cn(child.props.className, inputStyle),
                      ...resProps,
                    });
                  }
                  return child;
                })}
              </div>

              {fieldState.error && errorPosition === 'bottom' && (
                <div className="mt-1.5 text-sm font-medium text-red-600 transition-all duration-200">
                  {fieldState.error.message}
                </div>
              )}
            </div>

            {fieldState.error && errorPosition === 'inline' && (
              <div className="flex-shrink-0 text-sm font-medium text-red-600">
                {fieldState.error.message}
              </div>
            )}
          </div>
        );
      }}
      {...props}
    />
  );
};
