'use client'

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import type { BookableService } from '@/lib/site'

type BookingContextValue = {
  selectedService: BookableService
  selectService: (service: BookableService) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selectedService, setSelectedService] =
    useState<BookableService>('car-wash')

  const value = useMemo(
    () => ({ selectedService, selectService: setSelectedService }),
    [selectedService],
  )

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)

  if (!context) {
    throw new Error('useBooking must be used inside a BookingProvider.')
  }

  return context
}
