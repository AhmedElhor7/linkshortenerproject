import {
  LayoutDashboardIcon,
  Link2Icon,
  type LucideIcon,
  PencilIcon,
  ShieldCheckIcon,
  TagIcon,
  ZapIcon,
} from 'lucide-react'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionHeading } from '@/components/landing/section-heading'

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Link2Icon,
    title: 'Instant short links',
    description: 'Paste any long URL and get a clean, shareable short link in seconds.',
  },
  {
    icon: TagIcon,
    title: 'Custom slugs',
    description: 'Choose a memorable slug so your links are easy to read and recognize.',
  },
  {
    icon: LayoutDashboardIcon,
    title: 'One dashboard',
    description: 'Keep every link you create organized in a single, private dashboard.',
  },
  {
    icon: PencilIcon,
    title: 'Edit anytime',
    description: 'Update the destination of a link or remove it whenever plans change.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Secure accounts',
    description: 'Sign in securely. Only you can see and manage the links you create.',
  },
  {
    icon: ZapIcon,
    title: 'Fast redirects',
    description: 'Visitors are sent straight to your destination without extra steps.',
  },
]

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-10 px-4 py-20 sm:px-6"
    >
      <SectionHeading
        id="features-heading"
        eyebrow="Features"
        title="Everything you need to share better links"
        description="Shortly keeps link shortening simple, with the essentials built in from day one."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                <feature.icon className="size-5" aria-hidden="true" />
              </span>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}
