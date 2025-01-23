import React, { ComponentProps, PropsWithChildren, ReactElement } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { cn } from '../utils';

export type FieldProps = Omit<ComponentProps<typeof Controller>, 'render'> & {
  label?: string;
  renderLabel?: (props: any) => ReactElement;
  renderField?: (props: any) => ReactElement;
  rounded?: number;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
  inputContainerStyle?: React.CSSProperties;
  layout?: 'horizontal' | 'vertical';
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
  layout,
  ...props
}) => {
  const { control } = useFormContext();

  const _renderTitle = () => {
    if (renderLabel) {
      return renderLabel({ label, rules });
    }

    return (
      <div className="flex-0 form-label inline-block w-auto">
        <span className="text-sm font-semibold leading-4 text-gray-600">
          {rules?.required === true ? `${label}*` : label}
        </span>
      </div>
    );
  };

  return (
    <Controller
      key={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState }) => {
        const inputStyle = fieldState.error ? 'border-red-500 border-[1px]' : '';

        return (
          <div
            className={cn(
              `flex items-center space-x-2`,
              layout === 'horizontal' ? 'flex-row' : 'flex-col items-stretch space-x-0 space-y-2',
              containerProps?.className,
            )}
            {...containerProps}
          >
            {_renderTitle()}

            <div className={cn('flex flex-1 flex-col')}>
              <div className={cn(`flex flex-1`, inputContainerStyle)}>
                {React.Children.map(children, (child) => {
                  if (React.isValidElement(child)) {
                    return React.cloneElement(child as ReactElement, {
                      onChange,
                      onBlur,
                      value,
                      className: cn(child.props.className, inputStyle),
                    });
                  }
                  return child;
                })}
              </div>

              {fieldState.error && (
                <div className="text-sm font-semibold text-red-500">{fieldState.error.message}</div>
              )}
            </div>
          </div>
        );
      }}
      name={name}
      {...props}
    />
  );
};
