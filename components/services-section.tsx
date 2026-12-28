import Image from 'next/image'
import {
  ArrowUpRight,
  CarFront,
  Check,
  Clock,
  Droplets,
  Phone,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

import { Container } from '@/components/container'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { ServiceLink } from '@/components/service-link'
import { siteConfig, type BookableService } from '@/lib/site'

type Service = {
  title: string
  badge: string
  badgeClassName: string
  showLiveDot?: boolean
  icon: LucideIcon
  image: string
  imageAlt: string
  description: string
  features: string[]
  bookService: BookableService | null
  mutedImage?: boolean
}

const services: Service[] = [
  {
    title: 'Premium Mobile Car Wash',
    badge: 'Launching first',
    badgeClassName: 'bg-teal text-navy',
    icon: Droplets,
    image: '/images/service-car-wash.webp',
    imageAlt:
      'A gloved hand gliding a plush teal wash mitt across the foam-covered bonnet of a white car',
    description:
      'Exterior and interior cleaning at your doorstep — a showroom-grade shine without leaving home.',
    features: [
      'Snow-foam exterior wash',
      'Wheel, tyre & glass care',
      'Interior vacuum & dashboard wipe',
    ],
    bookService: 'car-wash',
  },
  {
    title: 'Emergency Bike Repair',
    badge: 'Available now',
    badgeClassName: 'bg-card/95 text-navy',
    showLiveDot: true,
    icon: Wrench,
    image: '/images/service-bike-repair.webp',
    imageAlt:
      'A Gaadiwaala technician repairing a scooter tyre with his tools laid out on a residential street',
    description:
      'Puncture, battery, chain or brakes — a trained technician reaches you and fixes it on the spot.',
    features: [
      'Puncture & tyre repair',
      'Battery jump-start & chain fixes',
      'Brake check & on-spot diagnosis',
    ],
    bookService: 'bike-repair',
  },
  {
    title: 'On-Demand Car Repair',
    badge: 'Coming soon',
    badgeClassName: 'bg-navy text-ink-inverse',
    icon: CarFront,
    image: '/images/service-car-repair.webp',
    imageAlt:
      'A technician inspecting a car engine bay with a diagnostic tablet in a residential driveway',
    description:
      'From diagnostics to major repairs, full car care at your doorstep is rolling out next.',
    features: [
      'Engine diagnostics & servicing',
      'Battery, AC & electrical fixes',
      'Major repairs — at your doorstep',
    ],
    bookService: null,
    mutedImage: true,
  },
]

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/80 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_28px_60px_-28px_rgba(15,23,42,0.35)]">
      <div className="relative aspect-[3/2] overflow-hidden bg-surface">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw"
          className={
            service.mutedImage
              ? 'object-cover saturate-[.75]'
              : 'object-cover'
          }
        />
        <span
          className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-sm backdrop-blur ${service.badgeClassName}`}
        >
          {service.showLiveDot && (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
          )}
          {service.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="flex size-11 items-center justify-center rounded-xl bg-teal-soft text-teal-ink">
          <Icon className="size-5" strokeWidth={2.2} aria-hidden="true" />
        </span>

        <h3 className="mt-4 text-balance font-display text-[1.35rem] font-bold leading-tight tracking-[-0.025em] text-navy">
          {service.title}
        </h3>

        <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <ul className="mt-5 flex flex-col gap-2.5">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm font-medium text-navy"
            >
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-teal-soft">
                <Check className="size-2.5 text-teal-ink" strokeWidth={3.5} aria-hidden="true" />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <div className="border-t border-border/70 pt-5">
            {service.bookService ? (
              <ServiceLink
                service={service.bookService}
                className="inline-flex h-11 w-full items-center justify-between gap-2 rounded-full bg-teal px-5 text-sm font-bold text-navy transition-all duration-200 hover:bg-teal-bright focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30"
              >
                Book Now
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ServiceLink>
            ) : (
              <div className="flex flex-col gap-3">
                <span className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-bold text-muted-foreground">
                  <Clock className="size-4" aria-hidden="true" />
                  Coming Soon
                </span>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-teal-ink transition-colors duration-200 hover:text-navy focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
                >
                  Need urgent car help? Call us
                  <Phone className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-y border-border/60 bg-surface py-20 sm:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <SectionEyebrow>What we do</SectionEyebrow>
            <h2 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-[-0.04em] text-navy sm:text-5xl">
              Our Services
            </h2>
          </div>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-right">
            From a weekly shine at home to an unexpected breakdown on the road —
            one call brings a trained professional to your parking spot.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          Not sure what your vehicle needs?
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-1.5 font-bold text-teal-ink transition-colors duration-200 hover:text-navy focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
          >
            Talk to an expert
            <Phone className="size-3.5" aria-hidden="true" />
          </a>
        </p>
      </Container>
    </section>
  )
}
