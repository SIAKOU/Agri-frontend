import type { InputHTMLAttributes } from 'react'
import { forwardRef } from 'react'
import { clsx } from 'clsx'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  hint?: string
  icon?: React.ReactNode
  helperText?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, hint, icon, id, helperText, ...props }, ref
) {
  const inputId = id ?? props.name ?? `input-${Math.random().toString(36).slice(2)}`
  return (
    <label htmlFor={inputId} className="text-sm block">
      {label && <div className="mb-1 text-neutral-500">{label}</div>}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          ref={ref}
          className={clsx(
            'w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2',
            icon && 'pl-10',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50',
            className,
          )}
          {...props}
        />
      </div>
      {helperText && <div className="mt-1 text-xs text-neutral-500">{helperText}</div>}
      {hint && <div className="mt-1 text-xs text-neutral-500">{hint}</div>}
    </label>
  )
})


