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
          <Button size="lg">
            Get started
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <Link href="/dashboard" className={cn(buttonVariants({ size: 'lg' }))}>
          Go to dashboard
          <ArrowRightIcon data-icon="inline-end" />
        </Link>
      </Show>
    </Suspense>
  )
}
