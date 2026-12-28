import { CarFront } from 'lucide-react'

import { cn } from '@/lib/utils'

type LogoProps = {
  variant?: 'light' | 'dark'
  className?: string
  onClick?: () => void
}

export function Logo({ variant = 'light', className, onClick }: LogoProps) {
  const isDark = variant === 'dark'

  return (
    <a
      href="#home"
      aria-label="Gaadiwaala — home"
      onClick={onClick}
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-4 focus-visible:ring-teal/30',
        className,
      )}
    >
      <span
        className={cn(
          'relative flex size-10 items-center justify-center rounded-[0.9rem] transition-transform duration-200 group-hover:-translate-y-0.5',
          isDark ? 'bg-teal text-navy' : 'bg-navy text-ink-inverse',
        )}
      >
        <CarFront className="size-5" strokeWidth={2.2} aria-hidden="true" />
        <span
          aria-hidden="true"
          className={cn(
            'absolute -bottom-0.5 right-1.5 h-1.5 w-4 -rotate-[18deg] rounded-full',
            isDark ? 'bg-navy' : 'bg-teal',
          )}
        />
      </span>
      <span
        className={cn(
          'font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.04em]',
          isDark ? 'text-ink-inverse' : 'text-navy',
        )}
      >
        Gaadi
        <span className={isDark ? 'text-teal-bright' : 'text-teal-ink'}>
          waala
        </span>
      </span>
    </a>
  )
}
