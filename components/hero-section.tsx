import Image from 'next/image'
import { ArrowRight, Check, Droplets, PhoneCall, ShieldCheck } from 'lucide-react'

import { Container } from '@/components/container'
import { ServiceLink } from '@/components/service-link'
import { siteConfig } from '@/lib/site'

const trustBadges = [
  'Same Day Service',
  'Trained Experts',
  'Doorstep Service',
  '100% Satisfaction',
]

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div aria-hidden="true" className="hero-dot-grid pointer-events-none absolute inset-0" />

      <Container className="relative grid gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12 lg:pb-24 lg:pt-16 xl:gap-16 xl:pt-20">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur">
            <span aria-hidden="true" className="size-2 rounded-full bg-teal" />
            Now serving {siteConfig.serviceAreas}
          </p>

          <h1 className="mt-6 text-balance font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-navy sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">
            Car Wash &amp; Bike Repair{' '}
            <span className="text-teal-ink">at Your Doorstep.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Emergency vehicle care when no garage is nearby. Fast. Reliable.
            Professional. From a showroom-grade car wash at home to a roadside
            bike fix — we come to you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ServiceLink
              service="car-wash"
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-teal px-6 text-[15px] font-bold text-navy shadow-[0_18px_34px_-16px_rgba(20,184,166,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-bright focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30"
            >
              Book Car Wash Now
              <ArrowRight className="size-4" aria-hidden="true" />
            </ServiceLink>

            <a
              href={siteConfig.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-navy/15 bg-card px-6 text-[15px] font-bold text-navy transition-colors duration-200 hover:border-navy/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/10"
            >
              <PhoneCall className="size-4 text-teal-ink" aria-hidden="true" />
              Call for Emergency Repair
            </a>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border/80 pt-5">
            {trustBadges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 text-sm font-semibold text-navy"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-teal-soft">
                  <Check className="size-3 text-teal-ink" strokeWidth={3} aria-hidden="true" />
                </span>
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] pb-8 sm:pb-2 lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -right-3 top-8 hidden h-[calc(100%-5rem)] w-[92%] rounded-[2.25rem] border border-teal/20 bg-teal-soft sm:block"
          />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-surface shadow-[0_36px_70px_-28px_rgba(15,23,42,0.42)] ring-1 ring-navy/5 sm:aspect-[5/4] lg:aspect-[4/3]">
            <Image
              src="/images/hero-car-wash.webp"
              alt="A Gaadiwaala technician washing a white SUV with foam at a customer's doorstep while a scooter waits nearby"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent"
            />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-card/95 px-3.5 py-2 text-xs font-bold text-navy shadow-sm backdrop-blur sm:left-5 sm:top-5">
              <span className="flex size-6 items-center justify-center rounded-full bg-teal-soft text-teal-ink">
                <Droplets className="size-3.5" aria-hidden="true" />
              </span>
              Doorstep car wash — live now
            </div>
          </div>

          <div className="absolute -bottom-1 left-3 flex items-center gap-3 rounded-2xl border border-border/80 bg-card/95 p-3 pr-4 shadow-[0_24px_50px_-20px_rgba(15,23,42,0.38)] backdrop-blur sm:bottom-6 sm:-left-5 sm:p-4 sm:pr-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-navy">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-navy">
                Trained &amp; verified
              </span>
              <span className="block text-xs text-muted-foreground">
                At your doorstep, 7 days a week
              </span>
            </span>
          </div>

          <div className="absolute -bottom-1 -right-2 hidden w-36 overflow-hidden rounded-[1.5rem] border-4 border-card bg-surface shadow-[0_24px_48px_-18px_rgba(15,23,42,0.45)] sm:block md:w-40 lg:-right-4 lg:w-44 xl:w-48">
            <div className="relative aspect-[3/4]">
              <Image
                src="/images/hero-technician.webp"
                alt="A friendly Gaadiwaala technician kneeling with his toolkit beside a scooter"
                fill
                loading="eager"
                sizes="200px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-3 pb-2.5 pt-10">
                <p className="text-[11px] font-bold leading-tight text-ink-inverse">
                  Your Gaadiwaala expert
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
