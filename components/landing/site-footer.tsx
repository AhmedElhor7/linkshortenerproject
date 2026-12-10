import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { Brand } from '@/components/landing/brand'

const footerLinks = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#faq', label: 'FAQ' },
]

// Reading the current time must happen inside a cache boundary with cacheComponents enabled.
async function CopyrightYear() {
  'use cache'
  return new Date().getFullYear()
}

export function SiteFooter() {
  return (
    <footer>
      <Separator />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Brand />
          <p className="text-sm text-muted-foreground">
            © <CopyrightYear /> Shortly. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-1">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn(buttonVariants({ variant: 'link' }))}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
