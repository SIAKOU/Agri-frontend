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

export function TH({ children }: PropsWithChildren) {
  return <th className="py-2 pr-4">{children}</th>
}

export function TD({ children }: PropsWithChildren) {
  return <td className="py-2 pr-4">{children}</td>
}


