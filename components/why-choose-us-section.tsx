import {
  ArrowUpRight,
  BadgeCheck,
  IndianRupee,
  Leaf,
  LocateFixed,
  PhoneCall,
  Radar,
  type LucideIcon,
} from 'lucide-react'

import { Container } from '@/components/container'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { siteConfig } from '@/lib/site'

type Benefit = {
  title: string
  description: string
  icon: LucideIcon
  badge?: string
}

const benefits: Benefit[] = [
  {
    title: 'No nearby garage? We come to you.',
    description:
      'Doorstep service wherever your vehicle is parked — home, office or roadside.',
    icon: LocateFixed,
  },
  {
    title: 'Emergency support, 7 days a week.',
    description:
      "Breakdowns don't keep office hours. Neither do our technicians.",
    icon: PhoneCall,
  },
  {
    title: 'Trained & verified technicians.',
    description:
      'Skilled professionals who handle your vehicle with care and respect.',
    icon: BadgeCheck,
  },
  {
    title: 'Transparent pricing.',
    description:
      'You know the price before we start. No surprises at the end.',
    icon: IndianRupee,
  },
  {
    title: 'Eco-friendly products.',
    description:
      'Water-conscious wash methods and biodegradable cleaning products.',
    icon: Leaf,
  },
  {
    title: 'Real-time tracking.',
    description:
      'Follow your technician from booking to doorstep — rolling out soon.',
    icon: Radar,
    badge: 'Coming soon',
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionEyebrow>Why Gaadiwaala</SectionEyebrow>
          <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-[-0.04em] text-navy sm:text-5xl">
            Why customers trust Gaadiwaala
          </h2>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            We built Gaadiwaala for the moment your vehicle needs care and the
            nearest garage feels too far. Reliable people, honest prices and a
            service that comes to you.
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal-ink">
                <PhoneCall className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">Prefer to talk?</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  A real person is here {siteConfig.hours}.
                </p>
              </div>
            </div>
            <a
              href={siteConfig.phoneHref}
              className="mt-4 inline-flex items-center gap-1.5 font-display text-xl font-bold tracking-tight text-teal-ink transition-colors duration-200 hover:text-navy focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
            >
              {siteConfig.phoneDisplay}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => {
            const Icon = benefit.icon

            return (
              <li
                key={benefit.title}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal/30 hover:shadow-[0_20px_45px_-28px_rgba(15,23,42,0.35)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-teal-soft text-teal-ink transition-colors duration-300 group-hover:bg-teal group-hover:text-navy">
                    <Icon className="size-5" strokeWidth={2.1} aria-hidden="true" />
                  </span>
                  {benefit.badge && (
                    <span className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      {benefit.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-pretty font-display text-[1.08rem] font-bold leading-snug tracking-[-0.015em] text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
