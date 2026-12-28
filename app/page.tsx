import { BookingProvider } from '@/components/booking-context'
import { BookingSection } from '@/components/booking-section'
import { CtaBanner } from '@/components/cta-banner'
import { HeroSection } from '@/components/hero-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhyChooseUsSection } from '@/components/why-choose-us-section'

export default function HomePage() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <BookingSection />
        <CtaBanner />
      </main>
      <SiteFooter />
    </BookingProvider>
  )
}
