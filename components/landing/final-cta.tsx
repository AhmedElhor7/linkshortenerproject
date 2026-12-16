import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AuthCta } from '@/components/landing/auth-cta'
import { Reveal } from '@/components/motion/reveal'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
      <Card className="border-beam relative items-center gap-6 overflow-hidden py-16 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute -top-24 left-1/4 size-80 animate-aurora rounded-full bg-aurora-1/25 blur-[100px]" />
          <div className="absolute -right-10 -bottom-24 size-80 animate-aurora-reverse rounded-full bg-aurora-2/25 blur-[100px]" />
        </div>
        <CardHeader className="relative w-full max-w-2xl justify-items-center gap-3">
          <CardTitle>
            <h2
              id="final-cta-heading"
              className="font-heading text-3xl font-semibold tracking-tight text-balance text-fade sm:text-4xl"
            >
              Ready to shorten your first link?
            </h2>
          </CardTitle>
          <CardDescription className="text-base text-pretty">
            Create an account in seconds and start sharing cleaner links today.
          </CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <AuthCta />
        </CardContent>
      </Card>
      </Reveal>
    </section>
  )
}
