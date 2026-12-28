import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14.2 8.4V6.9c0-.7.5-1.2 1.2-1.2h1.7V2.9h-2.3c-2.7 0-4.4 1.7-4.4 4.3v1.2H8.2v3h2.2v9.7h3.8v-9.7h2.6l.4-3h-3Z" />
    </svg>
  )
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.4 15 12l-4.8 2.6V9.4Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.7a8.4 8.4 0 1 1 15.5-4.2Z" />
      <path d="M8.8 8.5c.3-.1.6 0 .8.4l.7 1.4c.1.3.1.6-.1.8l-.4.4c.5 1 1.3 1.8 2.3 2.3l.4-.4c.2-.2.5-.3.8-.1l1.4.7c.4.2.5.5.4.8-.3.9-1.2 1.2-2.1 1.2a6.2 6.2 0 0 1-5.4-5.4c0-.9.3-1.8 1.2-2.1Z" />
    </svg>
  )
}
