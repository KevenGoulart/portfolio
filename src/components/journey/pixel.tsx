import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Panel({
  className,
  children
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('pixel-panel p-5 md:p-6', className)}>{children}</div>
  )
}

// section title on a wooden sign whose posts stand on the town street
export function Signpost({
  id,
  as: Heading = 'h2',
  className,
  children
}: {
  id?: string
  as?: 'h1' | 'h2'
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('signpost', className)}>
      <Heading id={id} className="sign-board">
        {children}
      </Heading>
      <div className="sign-posts" aria-hidden="true">
        <span />
        <span />
      </div>
    </div>
  )
}

export function PixelLink({
  href,
  icon,
  variant,
  children
}: {
  href: string
  icon?: ReactNode
  variant?: 'paper'
  children: ReactNode
}) {
  // other sites and PDFs open in a new tab so the journey stays where it was
  const external = /^https?:/.test(href) || href.endsWith('.pdf')
  return (
    <a
      href={href}
      className="pixel-button"
      data-variant={variant}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {icon}
      {children}
    </a>
  )
}
