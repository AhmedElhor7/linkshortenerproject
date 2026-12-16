import Link from 'next/link'
import { Suspense } from 'react'
import { Show, SignUpButton } from '@clerk/nextjs'
import { ArrowRightIcon } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

export function AuthCta() {
  return (
    <Suspense fallback={<Skeleton className="h-9 w-36 rounded-lg" />}>
      <Show when="signed-out">
        <SignUpButton>
          <Button size="lg" className="group/cta">
            Get started
            <ArrowRightIcon data-icon="inline-end" className="transition-transform duration-200 ease-snappy group-hover/cta:translate-x-0.5" />
          </Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <Link href="/dashboard" className={cn(buttonVariants({ size: 'lg' }), 'group/cta')}>
          Go to dashboard
          <ArrowRightIcon data-icon="inline-end" className="transition-transform duration-200 ease-snappy group-hover/cta:translate-x-0.5" />
        </Link>
      </Show>
    </Suspense>
  )
}
