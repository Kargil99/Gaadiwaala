import Image from 'next/image'
import { Check, PhoneCall } from 'lucide-react'

import { BookingForm } from '@/components/booking-form'
import { Container } from '@/components/container'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { siteConfig } from '@/lib/site'

const promises = [
  'Confirmation call within 5 minutes',
  'Trained technician at your door',
  'Transparent price before we begin',
]

export function BookingSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div
          id="booking"
          className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-[0_44px_90px_-52px_rgba(15,23,42,0.42)] lg:grid lg:grid-cols-[0.82fr_1.18fr]"
        >
          <div className="relative isolate overflow-hidden bg-navy p-8 text-ink-inverse sm:p-10 lg:p-12">
            <Image
              src="/images/hero-technician.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[52%_22%] opacity-30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-navy via-navy/90 to-navy/70"
            />
            <div aria-hidden="true" className="navy-dot-grid absolute inset-0" />

            <div className="relative flex h-full flex-col">
              <SectionEyebrow tone="dark">Book in 60 seconds</SectionEyebrow>

              <h2 className="mt-5 text-balance font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.04em] text-ink-inverse sm:text-4xl xl:text-[2.75rem]">
                Book your doorstep service.
              </h2>

              <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-ink-inverse-muted">
                Tell us what you need and where you&apos;re parked. We&apos;ll
                call back to confirm and send a technician your way.
              </p>

              <ul className="mt-8 flex flex-col gap-3.5">
                {promises.map((promise) => (
                  <li
                    key={promise}
                    className="flex items-start gap-3 text-sm font-medium text-ink-inverse"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-teal text-navy">
                      <Check className="size-3" strokeWidth={3.2} aria-hidden="true" />
                    </span>
                    {promise}
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-ink-inverse/10 pt-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-inverse-muted">
                  Prefer to talk?
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-ink-inverse transition-colors duration-200 hover:text-teal-bright focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-bright/50"
                >
                  <PhoneCall className="size-5 text-teal-bright" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
                <p className="mt-1.5 text-sm text-ink-inverse-muted">
                  Available {siteConfig.hours} · {siteConfig.serviceAreas}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 sm:p-10 lg:p-12">
            <BookingForm />
          </div>
        </div>
      </Container>
    </section>
  )
}
