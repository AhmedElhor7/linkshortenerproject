import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AuthCta } from '@/components/landing/auth-cta'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <Card className="items-center gap-6 py-12 text-center">
        <CardHeader className="w-full max-w-2xl justify-items-center gap-3">
          <CardTitle>
            <h2
              id="final-cta-heading"
              className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Ready to shorten your first link?
            </h2>
          </CardTitle>
          <CardDescription className="text-base text-pretty">
            Create an account in seconds and start sharing cleaner links today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AuthCta />
        </CardContent>
      </Card>
    </section>
  )
}
