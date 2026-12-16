import Link from 'next/link'
import { Suspense } from 'react'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'
import { Brand } from '@/components/landing/brand'

const navItems = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#faq', label: 'FAQ' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/60 backdrop-blur-xl backdrop-saturate-150">
      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-aurora-2 via-aurora-1 to-aurora-3"
      />
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Brand />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={cn(buttonVariants({ variant: 'ghost' }))}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Suspense fallback={<Skeleton className="h-8 w-36 rounded-lg" />}>
            <Show when="signed-out">
              <SignInButton>
                <Button variant="ghost">Sign in</Button>
              </SignInButton>
              <SignUpButton>
                <Button>Sign up</Button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <Link href="/dashboard" className={cn(buttonVariants({ variant: 'outline' }))}>
                Dashboard
              </Link>
              <UserButton />
            </Show>
          </Suspense>
        </div>
      </div>
    </header>
  )
}
