import type { PropsWithChildren } from 'react'

export function Table({ children }: PropsWithChildren) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        {children}
      </table>
    </div>
  )
}

export function THead({ children }: PropsWithChildren) {
  return <thead className="text-left text-neutral-500">{children}</thead>
}

export function TBody({ children }: PropsWithChildren) {
  return <tbody>{children}</tbody>
}

export function TR({ children }: PropsWithChildren) {
  return <tr className="border-t border-neutral-200/60 dark:border-neutral-800">{children}</tr>
}

export function TH({ children, ...rest }: PropsWithChildren & React.ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className="py-2 pr-4" {...(rest as any)}>{children}</th>
}

export function TD({ children, className, ...rest }: PropsWithChildren & React.TdHTMLAttributes<HTMLTableCellElement>) {
  const classNames = "py-2 pr-4" + (className ? ` ${className}` : "")
  return <td className={classNames} {...rest}>{children}</td>
}


