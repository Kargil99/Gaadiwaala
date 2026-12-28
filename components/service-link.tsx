'use client'

import type { ReactNode } from 'react'

import { useBooking } from '@/components/booking-context'
import type { BookableService } from '@/lib/site'

type ServiceLinkProps = {
  service: BookableService
  className?: string
  children: ReactNode
  onNavigate?: () => void
}

export function ServiceLink({
  service,
  className,
  children,
  onNavigate,
}: ServiceLinkProps) {
  const { selectService } = useBooking()

  return (
    <a
      href="#booking"
      className={className}
      onClick={() => {
        selectService(service)
        onNavigate?.()
      }}
    >
      {children}
    </a>
  )
}
