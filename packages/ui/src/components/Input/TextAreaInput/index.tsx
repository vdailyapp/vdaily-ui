import React from 'react';

import { cn } from '../../utils';
import { InputProps } from '../Input.type';

export type TextAreaInputProps = React.DetailedHTMLProps<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
> &
  InputProps<string> & {
    /**
     * Number of visible text lines for the control.
     * @default 3
     */
    rows?: number;
    /**
     * Enables automatic height adjustment based on content
     */
    autoResize?: boolean;
  };

export const TextAreaInput: React.FC<TextAreaInputProps> = ({
  value,
  onChange,
  className,
  disabled,
  rows = 3,
  autoResize = false,
  ...props
}) => {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    if (autoResize && textareaRef.current) {
      // Reset height to auto to get the correct scrollHeight
      textareaRef.current.style.height = 'auto';
      // Set the height to match the content
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value, autoResize]);

  return (
    <textarea
      ref={textareaRef}
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      rows={rows}
      className={cn(
        'w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 shadow-sm',
        'placeholder:text-gray-400',
        'transition-all duration-200 ease-in-out',
        'hover:border-gray-400',
        'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
        'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 disabled:border-gray-200',
        'resize-y',
        autoResize && 'resize-none overflow-hidden',
        className,
      )}
      {...props}
    />
  );
};
