import * as React from "react"

import { cn } from "@/lib/utils"

type ExtraProps = {
  icon?: React.ReactNode
  label?: string
  helperText?: string
}

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input"> & ExtraProps>(
  ({ className, type, icon, label, helperText, ...props }, ref) => {
    return (
      <div>
        {label ? <label className="mb-1 block text-sm font-medium text-muted-foreground">{label}</label> : null}
        <div className="flex items-center gap-2">
          {icon ? <span className="opacity-60">{icon}</span> : null}
          <input
            type={type}
            className={cn(
              "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
              className
            )}
            ref={ref}
            {...props}
          />
        </div>
        {helperText ? <p className="mt-1 text-sm text-muted-foreground">{helperText}</p> : null}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }
