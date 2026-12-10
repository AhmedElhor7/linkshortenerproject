import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionHeading } from '@/components/landing/section-heading'

const steps = [
  {
    title: 'Create an account',
    description: 'Sign up in a few seconds to get your own private link dashboard.',
  },
  {
    title: 'Paste a long URL',
    description: 'Add the link you want to shorten and optionally pick a custom slug.',
  },
  {
    title: 'Share your short link',
    description: 'Copy your new short link and share it anywhere: chats, email, or social.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-10 px-4 py-20 sm:px-6"
    >
      <SectionHeading
        id="how-it-works-heading"
        eyebrow="How it works"
        title="From long URL to short link in three steps"
        description="No setup or configuration. Just sign up, paste, and share."
      />
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex">
            <Card className="w-full">
              <CardHeader className="gap-2">
                <Badge variant="outline">Step {index + 1}</Badge>
                <CardTitle>{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  )
}
