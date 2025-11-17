/**
 * Composants de formulaire avancés - Design System AgriIntel
 * Champs de saisie intelligents avec validation et thème agricole
 */

import React from 'react';
import { clsx } from 'clsx';
import { Eye, EyeOff, AlertCircle, CheckCircle, Info, Search, Calendar, DollarSign } from 'lucide-react';

export interface FormInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
  loading?: boolean;
  optional?: boolean;
  showPasswordToggle?: boolean;
  searchable?: boolean;
  currency?: boolean;
  unit?: string;
  precision?: number;
}

export interface FormTextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
  loading?: boolean;
  optional?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  autoResize?: boolean;
}

export interface FormSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
  loading?: boolean;
  optional?: boolean;
  placeholder?: string;
  options?: Array<{
    value: string | number;
    label: string;
    disabled?: boolean;
  }>;
}

// Styles communs
const inputVariants = {
  default: 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600',
  filled: 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700',
  outline: 'bg-transparent border-slate-400 dark:border-slate-500',
};

const inputSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-4 py-3 text-base',
};

const inputStates = {
  default: 'border-slate-300 dark:border-slate-600 focus:border-emerald-500 focus:ring-emerald-500',
  error: 'border-red-500 focus:border-red-500 focus:ring-red-500',
  success: 'border-green-500 focus:border-green-500 focus:ring-green-500',
};

// Hook pour password toggle
const usePasswordToggle = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  
  const toggle = React.useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);
  
  return { showPassword, toggle };
};

// Hook pour auto-resize textarea
const useAutoResize = (value: string, autoResize: boolean) => {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  
  React.useEffect(() => {
    if (autoResize && textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [value, autoResize]);
  
  return textareaRef;
};

// Composant FormInput
export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
      description,
      error,
      success,
      leftIcon,
      rightIcon,
      size = 'md',
      variant = 'default',
      loading = false,
      optional = false,
      showPasswordToggle = false,
      searchable = false,
      currency = false,
      unit,
      precision = 2,
      type = 'text',
      className,
      id,
      ...props
    },
    ref
  ) => {
    const { showPassword, toggle } = usePasswordToggle();
    const inputId = id || React.useId();
    
    const hasError = Boolean(error);
    const hasSuccess = Boolean(success && !hasError);
    const state = hasError ? 'error' : hasSuccess ? 'success' : 'default';
    
    // Icônes par défaut
    const getDefaultIcon = () => {
      if (searchable) return <Search className="h-4 w-4" />;
      if (currency) return <DollarSign className="h-4 w-4" />;
      if (type === 'date' || type === 'datetime-local') return <Calendar className="h-4 w-4" />;
      return null;
    };
    
    const defaultLeftIcon = leftIcon || getDefaultIcon();
    const inputType = type === 'password' && showPassword ? 'text' : type;

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
          >
            {label}
            {optional && (
              <span className="text-slate-500 dark:text-slate-400 font-normal ml-1">
                (optionnel)
              </span>
            )}
          </label>
        )}
        
        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {defaultLeftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-slate-500 dark:text-slate-400">
                {defaultLeftIcon}
              </span>
            </div>
          )}
          
          {/* Input Field */}
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            className={clsx(
              'block w-full border rounded-lg shadow-sm transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900',
              'disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed',
              'text-slate-900 dark:text-slate-100 placeholder:text-slate-500',
              
              inputVariants[variant],
              inputSizes[size],
              inputStates[state],
              
              {
                'pl-10': Boolean(defaultLeftIcon),
                'pr-10': Boolean(rightIcon) || showPasswordToggle || type === 'password',
              },
              
              className
            )}
            {...props}
          />
          
          {/* Right Icon / Password Toggle */}
          {(rightIcon || showPasswordToggle || type === 'password') && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {type === 'password' && showPasswordToggle ? (
                <button
                  type="button"
                  onClick={toggle}
                  className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              ) : rightIcon ? (
                <span className="text-slate-500 dark:text-slate-400">{rightIcon}</span>
              ) : null}
            </div>
          )}
          
          {/* Loading Spinner */}
          {loading && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-600"></div>
            </div>
          )}
          
          {/* Unit Display */}
          {unit && !currency && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-slate-500 dark:text-slate-400 text-sm">
                {unit}
              </span>
            </div>
          )}
        </div>
        
        {/* Messages */}
        {(error || success || description) && (
          <div className="mt-2">
            {error && (
              <div className="flex items-center text-sm text-red-600 dark:text-red-400">
                <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                {error}
              </div>
            )}
            
            {success && !error && (
              <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                <CheckCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                {success}
              </div>
            )}
            
            {description && !error && !success && (
              <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                <Info className="h-4 w-4 mr-1 flex-shrink-0" />
                {description}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

// Composant FormTextarea
export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  (
    {
      label,
      description,
      error,
      success,
      size = 'md',
      variant = 'default',
      loading = false,
      optional = false,
      resize = 'vertical',
      autoResize = false,
      className,
      id,
      value,
      ...props
    },
    ref
  ) => {
    const autoResizeRef = useAutoResize(String(value || ''), autoResize);
    const textareaRef = ref || autoResizeRef;
    const textareaId = id || React.useId();
    
    const hasError = Boolean(error);
    const hasSuccess = Boolean(success && !hasError);
    const state = hasError ? 'error' : hasSuccess ? 'success' : 'default';

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label 
            htmlFor={textareaId}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
          >
            {label}
            {optional && (
              <span className="text-slate-500 dark:text-slate-400 font-normal ml-1">
                (optionnel)
              </span>
            )}
          </label>
        )}
        
        {/* Textarea Field */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            id={textareaId}
            value={value}
            className={clsx(
              'block w-full border rounded-lg shadow-sm transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900',
              'disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed',
              'text-slate-900 dark:text-slate-100 placeholder:text-slate-500',
              
              inputVariants[variant],
              inputSizes[size],
              inputStates[state],
              
              {
                'resize-none': resize === 'none',
                'resize-y': resize === 'vertical',
                'resize-x': resize === 'horizontal',
                'resize': resize === 'both',
                'min-h-[2.5rem]': autoResize,
              },
              
              className
            )}
            {...props}
          />
          
          {/* Loading Spinner */}
          {loading && (
            <div className="absolute top-3 right-3">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-600"></div>
            </div>
          )}
        </div>
        
        {/* Messages */}
        {(error || success || description) && (
          <div className="mt-2">
            {error && (
              <div className="flex items-center text-sm text-red-600 dark:text-red-400">
                <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                {error}
              </div>
            )}
            
            {success && !error && (
              <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                <CheckCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                {success}
              </div>
            )}
            
            {description && !error && !success && (
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {description}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

FormTextarea.displayName = 'FormTextarea';

// Composant FormSelect
export const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(
  (
    {
      label,
      description,
      error,
      success,
      size = 'md',
      variant = 'default',
      loading = false,
      optional = false,
      placeholder = 'Choisir une option...',
      options = [],
      className,
      id,
      children,
      ...props
    },
    ref
  ) => {
    const selectId = id || React.useId();
    
    const hasError = Boolean(error);
    const hasSuccess = Boolean(success && !hasError);
    const state = hasError ? 'error' : hasSuccess ? 'success' : 'default';

    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label 
            htmlFor={selectId}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
          >
            {label}
            {optional && (
              <span className="text-slate-500 dark:text-slate-400 font-normal ml-1">
                (optionnel)
              </span>
            )}
          </label>
        )}
        
        {/* Select Field */}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={clsx(
              'block w-full border rounded-lg shadow-sm transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900',
              'disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed',
              'text-slate-900 dark:text-slate-100 cursor-pointer',
              'pr-8 appearance-none bg-no-repeat bg-right',
              
              inputVariants[variant],
              inputSizes[size],
              inputStates[state],
              
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            
            {options.map((option, index) => (
              <option
                key={index}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
            
            {children}
          </select>
          
          {/* Custom Arrow */}
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          
          {/* Loading Spinner */}
          {loading && (
            <div className="absolute inset-y-0 right-8 pr-3 flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-600"></div>
            </div>
          )}
        </div>
        
        {/* Messages */}
        {(error || success || description) && (
          <div className="mt-2">
            {error && (
              <div className="flex items-center text-sm text-red-600 dark:text-red-400">
                <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                {error}
              </div>
            )}
            
            {success && !error && (
              <div className="flex items-center text-sm text-green-600 dark:text-green-400">
                <CheckCircle className="h-4 w-4 mr-1 flex-shrink-0" />
                {success}
              </div>
            )}
            
            {description && !error && !success && (
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {description}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

FormSelect.displayName = 'FormSelect';

// Composant FormGroup pour regrouper des champs
export interface FormGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  columns?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
}

export const FormGroup: React.FC<FormGroupProps> = ({
  title,
  description,
  columns = 1,
  gap = 'md',
  className,
  children,
  ...props
}) => {
  const gapClasses = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6',
  };

  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={clsx('space-y-4', className)} {...props}>
      {(title || description) && (
        <div>
          {title && (
            <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
              {title}
            </h3>
          )}
          {description && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      )}
      
      <div className={clsx('grid', columnClasses[columns], gapClasses[gap])}>
        {children}
      </div>
    </div>
  );
};

// Composant FormFieldset pour grouper logiquement
export interface FormFieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: string;
  legendSrOnly?: boolean;
}

export const FormFieldset = React.forwardRef<HTMLFieldSetElement, FormFieldsetProps>(
  ({ legend, legendSrOnly = false, className, children, ...props }, ref) => {
    return (
      <fieldset
        ref={ref}
        className={clsx('space-y-4', className)}
        {...props}
      >
        {legend && (
          <legend
            className={clsx(
              'text-base font-medium text-slate-900 dark:text-slate-100',
              { 'sr-only': legendSrOnly }
            )}
          >
            {legend}
          </legend>
        )}
        {children}
      </fieldset>
    );
  }
);

FormFieldset.displayName = 'FormFieldset';