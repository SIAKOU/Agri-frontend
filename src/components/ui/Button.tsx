/**
 * Composant Button - Design System AgriIntel
 * Inspiré de Material Design avec identité visuelle agricole
 */

import React from 'react';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost' | 'outline';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  rounded?: boolean;
}

const buttonVariants = {
  primary: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 text-white border-transparent shadow-sm hover:shadow-md',
  secondary: 'bg-slate-600 hover:bg-slate-700 focus:ring-slate-500 text-white border-transparent shadow-sm hover:shadow-md',
  success: 'bg-green-600 hover:bg-green-700 focus:ring-green-500 text-white border-transparent shadow-sm hover:shadow-md',
  warning: 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500 text-white border-transparent shadow-sm hover:shadow-md',
  danger: 'bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white border-transparent shadow-sm hover:shadow-md',
  ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent',
  outline: 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300',
};

const buttonSizes = {
  xs: 'px-2 py-1 text-xs font-medium',
  sm: 'px-3 py-1.5 text-sm font-medium',
  md: 'px-4 py-2 text-sm font-medium',
  lg: 'px-6 py-2.5 text-base font-medium',
  xl: 'px-8 py-3 text-lg font-semibold',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      loadingText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      rounded = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={clsx(
          // Base styles
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none',
          
          // Variants
          buttonVariants[variant],
          
          // Sizes
          buttonSizes[size],
          
          // Modifiers
          {
            'w-full': fullWidth,
            'rounded-full': rounded,
            'rounded-lg': !rounded,
          },
          
          className
        )}
        {...props}
      >
        {/* Left Icon */}
        {leftIcon && !loading && (
          <span className={clsx('mr-2', size === 'xs' ? '-ml-0.5' : '-ml-1')}>
            {leftIcon}
          </span>
        )}

        {/* Loading Spinner */}
        {loading && (
          <Loader2 
            className={clsx(
              'animate-spin',
              children || loadingText ? 'mr-2' : '',
              size === 'xs' ? 'h-3 w-3' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
            )} 
          />
        )}

        {/* Button Text */}
        {loading && loadingText ? loadingText : children}

        {/* Right Icon */}
        {rightIcon && !loading && (
          <span className={clsx('ml-2', size === 'xs' ? '-mr-0.5' : '-mr-1')}>
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

// Export variant utilities for external use
export const getButtonVariant = (variant: ButtonProps['variant'] = 'primary') => 
  buttonVariants[variant];

export const getButtonSize = (size: ButtonProps['size'] = 'md') => 
  buttonSizes[size];


