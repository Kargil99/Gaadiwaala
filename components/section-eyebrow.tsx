import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SectionEyebrowProps = {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionEyebrow({
  children,
  tone = 'light',
  className,
}: SectionEyebrowProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em]',
        tone === 'light' ? 'text-teal-ink' : 'text-teal-bright',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-px w-6',
          tone === 'light' ? 'bg-teal' : 'bg-teal-bright',
        )}
      />
      {children}
    </p>
  )
}
