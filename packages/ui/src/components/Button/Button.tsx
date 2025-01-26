import React, { forwardRef, memo, PropsWithChildren } from 'react';

import { useThemeProps } from '../hooks/use-theme-props';
import { cn } from '../utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends PropsWithChildren, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  /**
   * Button variant that determines the visual style
   * @default 'primary'
   */
  variant?: ButtonVariant;
  
  /**
   * Button size variant
   * @default 'md'
   */
  size?: ButtonSize;
  
  /**
   * Optional loading state
   * @default false
   */
  loading?: boolean;
  
  /**
   * Optional icon to display before the button content
   */
  startIcon?: React.ReactNode;
  
  /**
   * Optional icon to display after the button content
   */
  endIcon?: React.ReactNode;
  
  /**
   * Optional title for the button
   */
  title?: string;
  
  /**
   * Full width mode
   * @default false
   */
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-gray-700 hover:bg-gray-800 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  ghost: 'bg-transparent hover:bg-gray-100 text-gray-800',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
  success: 'bg-green-600 hover:bg-green-700 text-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-2 text-sm',
  md: 'h-10 px-3',
  lg: 'h-12 px-4 text-lg',
};

export const Button = memo(forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const {
    children,
    disabled,
    loading,
    title,
    className,
    variant = 'primary',
    size = 'md',
    startIcon,
    endIcon,
    fullWidth,
    onClick,
    ...rest
  } = useThemeProps({
    name: 'Button',
    props: { ...props },
  }) as ButtonProps & { variant: ButtonVariant; size: ButtonSize };

  // Prevent button actions when loading
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  const content = title || children;
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      className={cn(
        // Base styles
        'inline-flex items-center justify-center rounded-2xl font-semibold transition-colors duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-60',
        
        // Variant styles
        variantStyles[variant],
        
        // Size styles
        sizeStyles[size],
        
        // Width control
        fullWidth && 'w-full',
        
        // Custom classes
        className,
      )}
      disabled={isDisabled}
      {...rest}
      onClick={handleClick}
      role="button"
      aria-disabled={isDisabled}
      aria-busy={loading}
    >
      {/* Loading spinner */}
      {loading && (
        <svg 
          className="mr-2 h-4 w-4 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}

      {/* Start Icon */}
      {!loading && startIcon && (
        <span className="mr-2 inline-flex items-center">{startIcon}</span>
      )}

      {/* Main Content */}
      <span className={cn(
        'inline-flex items-center',
        (startIcon || loading) && 'ml-2',
        endIcon && 'mr-2'
      )}>
        {content}
      </span>

      {/* End Icon */}
      {endIcon && <span className="ml-2 inline-flex items-center">{endIcon}</span>}
    </button>
  );
}));

Button.displayName = 'Button';
