'use client'

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  CarFront,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplets,
  PhoneCall,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

import { useBooking } from '@/components/booking-context'
import {
  BOOKING_OPTIONS,
  buildWhatsAppUrl,
  getServiceForVehicle,
  getVehicleForService,
  siteConfig,
  type BookableService,
  type VehicleType,
} from '@/lib/site'
import { cn } from '@/lib/utils'

type FieldName = 'name' | 'phone' | 'location' | 'preferredTime'

type FormValues = {
  name: string
  phone: string
  location: string
  preferredTime: string
}

type FormErrors = Partial<Record<FieldName, string>>

type Choice<T extends string> = {
  value: T
  label: string
  icon: LucideIcon
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  location: '',
  preferredTime: '',
}

const vehicleOptions: Choice<VehicleType>[] = [
  { value: 'car', label: 'Car', icon: CarFront },
  { value: 'bike', label: 'Bike', icon: Bike },
]

const serviceOptions: Choice<BookableService>[] = [
  { value: 'car-wash', label: BOOKING_OPTIONS['car-wash'].label, icon: Droplets },
  { value: 'bike-repair', label: BOOKING_OPTIONS['bike-repair'].label, icon: Wrench },
]

const preferredTimes = [
  'As soon as possible',
  'Today · 9 AM – 12 PM',
  'Today · 12 PM – 4 PM',
  'Today · 4 PM – 8 PM',
  'Tomorrow · 9 AM – 12 PM',
  'Tomorrow · 12 PM – 4 PM',
  'Tomorrow · 4 PM – 8 PM',
]

const fieldBaseClass =
  'h-12 w-full rounded-xl border border-input bg-background px-4 text-[15px] font-medium text-navy shadow-[0_1px_2px_rgba(15,23,42,0.03)] outline-none transition-colors duration-200 placeholder:font-normal placeholder:text-muted-foreground/60 focus:border-teal-ink focus:ring-4 focus:ring-teal/15'

const fieldErrorClass =
  'border-destructive focus:border-destructive focus:ring-destructive/10'

const labelClass = 'text-sm font-semibold text-navy'

function normalizePhone(value: string) {
  return value
    .replace(/\D/g, '')
    .replace(/^91(?=\d{10}$)/, '')
    .slice(0, 10)
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!/^[6-9]\d{9}$/.test(normalizePhone(values.phone))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.'
  }

  if (values.location.trim().length < 10) {
    errors.location = 'Add your society, area and city so we can find you.'
  }

  if (!values.preferredTime) {
    errors.preferredTime = 'Choose a preferred time for our visit.'
  }

  return errors
}

export function BookingForm() {
  const { selectedService, selectService } = useBooking()
  const vehicle = getVehicleForService(selectedService)

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const locationRef = useRef<HTMLTextAreaElement>(null)
  const timeRef = useRef<HTMLSelectElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!whatsappUrl) return

    const result = resultRef.current
    if (!result) return

    result.focus({ preventScroll: true })

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    result.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }, [whatsappUrl])

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }))

    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function handleVehicleChange(nextVehicle: VehicleType) {
    selectService(getServiceForVehicle(nextVehicle))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    const firstInvalidField = (Object.keys(nextErrors) as FieldName[])[0]

    if (firstInvalidField) {
      if (firstInvalidField === 'name') nameRef.current?.focus()
      if (firstInvalidField === 'phone') phoneRef.current?.focus()
      if (firstInvalidField === 'location') locationRef.current?.focus()
      if (firstInvalidField === 'preferredTime') timeRef.current?.focus()
      return
    }

    const message = [
      'Hi Gaadiwaala, I would like to book a service.',
      '',
      `Name: ${values.name.trim()}`,
      `Phone: +91 ${normalizePhone(values.phone)}`,
      `Vehicle type: ${vehicle === 'car' ? 'Car' : 'Bike'}`,
      `Service type: ${BOOKING_OPTIONS[selectedService].label}`,
      `Location: ${values.location.trim()}`,
      `Preferred time: ${values.preferredTime}`,
    ].join('\n')

    const url = buildWhatsAppUrl(message)
    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if (whatsappUrl) {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        aria-live="polite"
        className="flex min-h-[440px] flex-col justify-center outline-none"
      >
        <span className="flex size-14 items-center justify-center rounded-2xl bg-teal-soft text-teal-ink">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-ink">
          One last step
        </p>
        <h3 className="mt-2 text-balance font-display text-2xl font-extrabold tracking-[-0.03em] text-navy sm:text-3xl">
          Your request is ready to send.
        </h3>
        <p className="mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
          WhatsApp is opening with your service details. Press send there and
          our team will call you within 5 minutes to confirm.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-bright focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30"
          >
            Open WhatsApp
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-bold text-navy transition-colors duration-200 hover:bg-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/20"
          >
            <PhoneCall className="size-4 text-teal-ink" aria-hidden="true" />
            Call instead
          </a>
        </div>

        <button
          type="button"
          onClick={() => setWhatsappUrl(null)}
          className="mt-5 self-start text-sm font-bold text-teal-ink underline-offset-4 transition-colors duration-200 hover:text-navy hover:underline focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
        >
          Edit my request
        </button>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Didn&apos;t see WhatsApp open? Tap &ldquo;Open WhatsApp&rdquo; above,
          or call us directly at{' '}
          <a
            href={siteConfig.phoneHref}
            className="font-semibold text-teal-ink underline-offset-4 hover:underline"
          >
            {siteConfig.phoneDisplay}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-navy sm:text-[1.75rem]">
            Request a service
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Takes less than a minute. No payment now.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-ink">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
          Fast response
        </span>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="booking-name" className={labelClass}>
              Name
            </label>
            <input
              ref={nameRef}
              id="booking-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Aarav Sharma"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'booking-name-error' : undefined}
              className={cn(fieldBaseClass, errors.name && fieldErrorClass)}
            />
            {errors.name && (
              <p id="booking-name-error" className="text-xs font-medium text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="booking-phone" className={labelClass}>
              Phone Number
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-muted-foreground"
              >
                +91
              </span>
              <input
                ref={phoneRef}
                id="booking-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                value={values.phone}
                onChange={(event) =>
                  updateField('phone', event.target.value.replace(/[^\d\s+]/g, '').slice(0, 14))
                }
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                className={cn(fieldBaseClass, 'pl-12', errors.phone && fieldErrorClass)}
              />
            </div>
            {errors.phone && (
              <p id="booking-phone-error" className="text-xs font-medium text-destructive">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset className="flex min-w-0 flex-col gap-2">
            <legend className={labelClass}>Vehicle Type</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {vehicleOptions.map((option) => {
                const Icon = option.icon
                const checked = vehicle === option.value

                return (
                  <label
                    key={option.value}
                    className={cn(
                      'flex cursor-pointer select-none items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-200 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal/25',
                      checked
                        ? 'border-teal bg-teal-soft text-navy shadow-[inset_0_0_0_1px_var(--teal)]'
                        : 'border-border bg-card text-muted-foreground hover:border-navy/20 hover:text-navy',
                    )}
                  >
                    <input
                      type="radio"
                      name="vehicleType"
                      value={option.value}
                      checked={checked}
                      onChange={() => handleVehicleChange(option.value)}
                      className="sr-only"
                    />
                    <Icon
                      className={cn('size-4', checked && 'text-teal-ink')}
                      aria-hidden="true"
                    />
                    {option.label}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="flex min-w-0 flex-col gap-2">
            <legend className={labelClass}>Service Type</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {serviceOptions.map((option) => {
                const Icon = option.icon
                const checked = selectedService === option.value

                return (
                  <label
                    key={option.value}
                    className={cn(
                      'flex cursor-pointer select-none items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-all duration-200 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal/25',
                      checked
                        ? 'border-teal bg-teal-soft text-navy shadow-[inset_0_0_0_1px_var(--teal)]'
                        : 'border-border bg-card text-muted-foreground hover:border-navy/20 hover:text-navy',
                    )}
                  >
                    <input
                      type="radio"
                      name="serviceType"
                      value={option.value}
                      checked={checked}
                      onChange={() => selectService(option.value)}
                      className="sr-only"
                    />
                    <Icon
                      className={cn('size-4', checked && 'text-teal-ink')}
                      aria-hidden="true"
                    />
                    {option.label}
                  </label>
                )
              })}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="booking-location" className={labelClass}>
            Location / Address
          </label>
          <textarea
            ref={locationRef}
            id="booking-location"
            name="location"
            rows={2}
            autoComplete="street-address"
            placeholder="House / flat no., society, area, city"
            value={values.location}
            onChange={(event) => updateField('location', event.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'booking-location-error' : undefined}
            className={cn(
              fieldBaseClass,
              'h-auto min-h-[84px] resize-y py-3 leading-relaxed',
              errors.location && fieldErrorClass,
            )}
          />
          {errors.location && (
            <p id="booking-location-error" className="text-xs font-medium text-destructive">
              {errors.location}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="booking-time" className={labelClass}>
            Preferred Time
          </label>
          <div className="relative">
            <select
              ref={timeRef}
              id="booking-time"
              name="preferredTime"
              value={values.preferredTime}
              onChange={(event) => updateField('preferredTime', event.target.value)}
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={errors.preferredTime ? 'booking-time-error' : undefined}
              className={cn(
                fieldBaseClass,
                'appearance-none pr-11',
                !values.preferredTime && 'text-muted-foreground',
                errors.preferredTime && fieldErrorClass,
              )}
            >
              <option value="" disabled>
                Select a time slot
              </option>
              {preferredTimes.map((time) => (
                <option key={time} value={time} className="text-navy">
                  {time}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          {errors.preferredTime && (
            <p id="booking-time-error" className="text-xs font-medium text-destructive">
              {errors.preferredTime}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 pt-1">
          <button
            type="submit"
            className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-teal px-6 text-base font-bold text-navy shadow-[0_18px_36px_-16px_rgba(20,184,166,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-bright focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30 active:translate-y-0"
          >
            Request Service
            <ArrowRight
              className="size-5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <p className="flex items-start justify-center gap-2 text-center text-sm font-medium leading-relaxed text-muted-foreground">
            <Clock className="mt-1 size-4 shrink-0 text-teal-ink" aria-hidden="true" />
            <span>
              We will call you within 5 minutes to confirm. Your request opens
              in WhatsApp, ready to send.
            </span>
          </p>
        </div>
      </form>
    </div>
  )
}
