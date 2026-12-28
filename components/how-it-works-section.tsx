import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Navigation,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

import { Container } from '@/components/container'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { ServiceLink } from '@/components/service-link'

type Step = {
  title: string
  description: string
  icon: LucideIcon
}

const steps: Step[] = [
  {
    title: 'Book or Call',
    description:
      'Pick a service and share your location, or call us if you need urgent help.',
    icon: CalendarCheck,
  },
  {
    title: 'We Reach Your Location',
    description:
      'A trained technician arrives at your doorstep with the right tools and products.',
    icon: Navigation,
  },
  {
    title: 'Service at Your Doorstep',
    description:
      'Sit back while we wash, repair or inspect your vehicle — right outside your home.',
    icon: Wrench,
  },
  {
    title: 'Pay & Drive Happy',
    description:
      'Check the work, pay transparently and get back on the road with a smile.',
    icon: BadgeCheck,
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden bg-navy py-20 text-ink-inverse sm:py-28"
    >
      <div aria-hidden="true" className="navy-dot-grid pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow tone="dark" className="justify-center">
            How it works
          </SectionEyebrow>
          <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-[-0.04em] text-ink-inverse sm:text-5xl">
            How Gaadiwaala Works
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-ink-inverse-muted">
            From one tap to a spotless ride — here&apos;s how doorstep vehicle
            care works.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t border-dashed border-ink-inverse/20 lg:block"
          />

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <li
                key={step.title}
                className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
              >
                <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-teal text-navy shadow-[0_0_0_8px_var(--navy)]">
                  <Icon className="size-6" strokeWidth={2.1} aria-hidden="true" />
                </div>

                <div className="lg:mt-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-bright">
                    Step {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-ink-inverse">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-inverse-muted lg:mx-auto">
                    {step.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-14 flex justify-center">
          <ServiceLink
            service="car-wash"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-bright focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30"
          >
            Book a doorstep car wash
            <ArrowRight className="size-4" aria-hidden="true" />
          </ServiceLink>
        </div>
      </Container>
    </section>
  )
}
