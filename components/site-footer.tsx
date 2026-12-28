import { Mail, MapPin, Phone } from 'lucide-react'

import { Container } from '@/components/container'
import { Logo } from '@/components/logo'
import { ServiceLink } from '@/components/service-link'
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from '@/components/social-icons'
import { navLinks, siteConfig, socialLinks } from '@/lib/site'

function SocialIcon({
  name,
  className,
}: {
  name: (typeof socialLinks)[number]['name']
  className?: string
}) {
  if (name === 'Instagram') return <InstagramIcon className={className} />
  if (name === 'Facebook') return <FacebookIcon className={className} />
  if (name === 'YouTube') return <YoutubeIcon className={className} />
  return <WhatsAppIcon className={className} />
}

const footerLinkClass =
  'text-sm text-ink-inverse-muted transition-colors duration-200 hover:text-teal-bright focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40'

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-navy text-ink-inverse">
      <Container className="pb-8 pt-16 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1.1fr] lg:gap-12">
          <div className="max-w-sm">
            <Logo variant="dark" />
            <p className="mt-5 text-pretty text-sm leading-relaxed text-ink-inverse-muted">
              Vehicle care that comes to you — premium mobile car wash and
              emergency bike repair, wherever you&apos;re parked.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-teal-bright">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-bright" />
              {siteConfig.serviceAreas}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Gaadiwaala on ${link.name}`}
                  className="flex size-10 items-center justify-center rounded-full border border-ink-inverse/15 bg-ink-inverse/5 text-ink-inverse transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-bright/50 hover:bg-teal hover:text-navy focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30"
                >
                  <SocialIcon name={link.name} className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink-inverse">
              Quick Links
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={footerLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink-inverse">
              Services
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <ServiceLink service="car-wash" className={footerLinkClass}>
                  Premium Mobile Car Wash
                </ServiceLink>
              </li>
              <li>
                <ServiceLink service="bike-repair" className={footerLinkClass}>
                  Emergency Bike Repair
                </ServiceLink>
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <a href="#services" className={footerLinkClass}>
                  On-Demand Car Repair
                </a>
                <span className="rounded-full bg-ink-inverse/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ink-inverse-muted">
                  Soon
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink-inverse">
              Get in Touch
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-teal-bright" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-inverse-muted">
                    Call us
                  </span>
                  <a
                    href={siteConfig.phoneHref}
                    className="mt-1 inline-block text-sm font-semibold text-ink-inverse transition-colors duration-200 hover:text-teal-bright focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-teal-bright" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-inverse-muted">
                    Email us
                  </span>
                  <a
                    href={siteConfig.emailHref}
                    className="mt-1 inline-block text-sm font-semibold text-ink-inverse transition-colors duration-200 hover:text-teal-bright focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
                  >
                    {siteConfig.email}
                  </a>
                </span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-bright" aria-hidden="true" />
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-inverse-muted">
                    Service areas
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-ink-inverse">
                    {siteConfig.serviceAreas}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-inverse-muted">
                    More areas coming soon
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-inverse/10 pt-6 text-xs text-ink-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Gaadiwaala. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-bright" />
            {siteConfig.tagline}
          </p>
        </div>
      </Container>
    </footer>
  )
}
