import React, { forwardRef, memo, PropsWithChildren } from 'react';
import { Slot } from '@radix-ui/react-slot';

import { useThemeProps } from '../hooks/use-theme-props';
import { cn } from '../utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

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

  /**
   * Border radius style
   * @default 'lg'
   */
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

  /**
   * Render as child element (composition pattern)
   * @default false
   */
  asChild?: boolean;
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 py-1 text-sm gap-1.5',
  md: 'h-10 px-4 py-2 text-base gap-2',
  lg: 'h-12 px-6 py-3 text-lg gap-2.5',
  icon: 'h-10 w-10 p-0',
};

const roundedStyles: Record<NonNullable<ButtonProps['rounded']>, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  full: 'rounded-full',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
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
    rounded = '2xl',
    asChild = false,
    onClick,
    ...rest
  } = useThemeProps({
    name: 'Button',
    props: {
      ...props,
      variant: props.variant || 'primary',
      size: props.size || 'md',
      rounded: props.rounded || '2xl',
    },
  });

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
  const isIconOnly = size === 'icon';
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      ref={ref}
      className={cn(
        // Base styles with flexbox for icon support
        'inline-flex items-center justify-center',
        
        // Size styles (includes gap for icon spacing)
        sizeStyles[size],

        // Border radius
        roundedStyles[rounded],

        // Width control
        fullWidth && 'w-full',

        // Focus styles
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',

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
      {/* Loading spinner - only show when loading */}
      {loading && (
        <svg 
          className={cn(
            'animate-spin',
            isIconOnly ? 'h-5 w-5' : 'h-4 w-4'
          )} 
          fill="none" 
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}

      {/* Start Icon - hide when loading */}
      {!loading && startIcon && (
        <span className="inline-flex items-center" aria-hidden="true">
          {startIcon}
        </span>
      )}

      {/* Main Content - hide when loading and iconOnly */}
      {!loading && !isIconOnly && <span className="inline-flex items-center">{content}</span>}

      {/* End Icon - hide when loading */}
      {!loading && endIcon && (
        <span className="inline-flex items-center" aria-hidden="true">
          {endIcon}
        </span>
      )}
    </Comp>
  );
});

Button.displayName = 'Button';
