import { PhoneCall } from 'lucide-react'

import { Container } from '@/components/container'
import { siteConfig } from '@/lib/site'

export function CtaBanner() {
  return (
    <section className="bg-teal-soft py-16 sm:py-20">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-card/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-teal-ink ring-1 ring-teal/20">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
            Emergency support
          </p>
          <h2 className="mt-5 text-balance font-display text-3xl font-extrabold tracking-[-0.04em] text-navy sm:text-4xl lg:text-5xl">
            Need emergency help right now?
          </h2>
          <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-navy/75">
            Flat tyre, dead battery or a bike that won&apos;t start? Call us and
            we&apos;ll head your way.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-navy px-7 text-base font-bold text-ink-inverse shadow-[0_22px_46px_-20px_rgba(15,23,42,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/20 sm:w-auto"
          >
            <PhoneCall className="size-5 text-teal-bright" aria-hidden="true" />
            Call Us Now
          </a>
          <a
            href={siteConfig.phoneHref}
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-navy transition-colors duration-200 hover:text-teal-ink focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink/40"
          >
            {siteConfig.phoneDisplay}
          </a>
          <p className="text-sm font-medium text-navy/60">
            Open {siteConfig.hours}
          </p>
        </div>
      </Container>
    </section>
  )
}
