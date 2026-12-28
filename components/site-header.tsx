'use client'

import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'

import { Container } from '@/components/container'
import { Logo } from '@/components/logo'
import { navLinks, siteConfig } from '@/lib/site'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Logo onClick={closeMenu} />

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-navy focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.phoneHref}
            aria-label={`Call Gaadiwaala now at ${siteConfig.phoneDisplay}`}
            className="group hidden items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pl-2 pr-4 transition-colors duration-200 hover:border-teal/60 hover:bg-teal-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/25 md:inline-flex"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-teal-soft text-teal-ink transition-colors duration-200 group-hover:bg-teal group-hover:text-navy">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Call Now
              </span>
              <span className="mt-1 text-sm font-bold tracking-tight text-navy tabular-nums">
                {siteConfig.phoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={siteConfig.phoneHref}
            aria-label={`Call Gaadiwaala now at ${siteConfig.phoneDisplay}`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-navy transition-colors duration-200 hover:border-teal/60 hover:bg-teal-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/25 md:hidden"
          >
            <Phone className="size-4" aria-hidden="true" />
          </a>

          <a
            href="#booking"
            className="hidden h-11 items-center justify-center rounded-full bg-teal px-5 text-sm font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-bright hover:shadow-[0_12px_24px_-10px_rgba(20,184,166,0.75)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30 sm:inline-flex"
          >
            Book Service
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-navy transition-colors duration-200 hover:bg-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/25 lg:hidden"
          >
            {isMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-border bg-background shadow-[0_28px_50px_-24px_rgba(15,23,42,0.3)] lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="border-b border-border/70 py-3.5 text-base font-semibold text-navy transition-colors duration-200 last:border-b-0 hover:text-teal-ink focus-visible:outline-none"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href="#booking"
                onClick={closeMenu}
                className="inline-flex h-12 items-center justify-center rounded-full bg-teal px-5 text-sm font-bold text-navy transition-colors duration-200 hover:bg-teal-bright focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/30"
              >
                Book Service
              </a>
              <a
                href={siteConfig.phoneHref}
                onClick={closeMenu}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-bold text-navy transition-colors duration-200 hover:bg-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/25"
              >
                <Phone className="size-4 text-teal-ink" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
