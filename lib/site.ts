export const siteConfig = {
  name: "Gaadiwaala",
  tagline: "Vehicle Care at Your Doorstep – Anytime, Anywhere",
  phoneDisplay: "+91 88503 98336",
  phoneHref: "tel:+918850398336",
  whatsappNumber: "918850398336",
  email: "hello@gaadiwaala.in",
  emailHref: "mailto:hello@gaadiwaala.in",
  serviceAreas: "Miraroad and nearer locations",
  hours: "7 days a week",
} as const

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Book Now", href: "#booking" },
  { label: "Contact", href: "#contact" },
] as const

export const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "Facebook", href: "https://www.facebook.com/" },
  { name: "YouTube", href: "https://www.youtube.com/" },
  { name: "WhatsApp", href: `https://wa.me/${siteConfig.whatsappNumber}` },
] as const

export type BookableService = "car-wash" | "bike-repair"

export type VehicleType = "car" | "bike"

export const BOOKING_OPTIONS: Record<
  BookableService,
  { label: string; vehicle: VehicleType }
> = {
  "car-wash": { label: "Car Wash", vehicle: "car" },
  "bike-repair": { label: "Bike Repair", vehicle: "bike" },
}

export function getVehicleForService(service: BookableService): VehicleType {
  return BOOKING_OPTIONS[service].vehicle
}

export function getServiceForVehicle(vehicle: VehicleType): BookableService {
  return vehicle === "car" ? "car-wash" : "bike-repair"
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}
