import { forwardRef } from 'react';

export type SelectOption = {
  value: string;
  label: string;
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  icon?: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, icon, id, className = '', ...props }, ref) => {
    const selectId = id ?? props.name ?? `select-${Math.random().toString(36).slice(2)}`
    return (
      <div>
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" aria-hidden="true">
              {icon}
            </div>
          )}
          <select
            id={selectId}
            ref={ref}
            className={`w-full px-3 py-2 ${
              icon ? 'pl-10' : ''
            } border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-neutral-800 dark:text-white transition-colors ${className}`}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  }
);

Select.displayName = 'Select';