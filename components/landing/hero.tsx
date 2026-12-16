import { ArrowDownIcon, CheckIcon, GlobeIcon, Link2Icon } from 'lucide-react'
import { AuroraBackground } from '@/components/motion/aurora-background'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import { AuthCta } from '@/components/landing/auth-cta'

export function Hero() {
  return (
    <div className="relative isolate">
    <AuroraBackground />
    <section
      aria-labelledby="hero-heading"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:py-32 lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-6 animate-in duration-700 ease-snappy fade-in slide-in-from-bottom-4">
        <Badge variant="outline" className="h-7 gap-2 bg-background/40 px-3 backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping-soft rounded-full bg-primary" />
            <span className="relative size-2 rounded-full bg-primary" />
          </span>
          Simple link shortening
        </Badge>
        <h1
          id="hero-heading"
          className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Short links that are{' '}
          <span className="text-gradient animate-gradient-pan">easy to share.</span>
        </h1>
        <p className="max-w-xl text-lg text-pretty text-muted-foreground">
          Turn long, messy URLs into clean short links in seconds. Pick a custom slug, keep every
          link in one place, and update them whenever you need.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <AuthCta />
          <a href="#how-it-works" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
            See how it works
          </a>
        </div>
      </div>
      <div className="w-full max-w-md animate-in justify-self-center duration-1000 ease-snappy fade-in slide-in-from-bottom-8 lg:justify-self-end">
      <div className="animate-float">
      <Card className="border-beam w-full bg-card/70 shadow-[0_20px_80px_-20px_var(--aurora-1)] backdrop-blur-xl">
        <CardHeader>
          <CardTitle>Shorten a link</CardTitle>
          <CardDescription>Here&apos;s what a Shortly link looks like.</CardDescription>
          <CardAction>
            <Badge variant="outline">Example</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Item variant="muted">
            <ItemMedia variant="icon">
              <GlobeIcon />
            </ItemMedia>
            <ItemContent className="min-w-0">
              <ItemTitle>Long URL</ItemTitle>
              <ItemDescription className="font-mono break-all">
                https://www.example.com/blog/2026/product-launch-announcement?utm_source=newsletter&amp;utm_campaign=spring
              </ItemDescription>
            </ItemContent>
          </Item>
          <ArrowDownIcon aria-hidden="true" className="size-4 self-center text-primary" />
          <Item variant="outline">
            <ItemMedia variant="icon">
              <Link2Icon />
            </ItemMedia>
            <ItemContent className="min-w-0">
              <ItemTitle>Short link</ItemTitle>
              <ItemDescription className="font-mono text-primary">
                shortly.app/
                <span
                  aria-label="launch"
                  className="inline-block animate-typewriter overflow-hidden border-r-2 border-primary align-bottom whitespace-nowrap [--chars:6]"
                >
                  launch
                </span>
              </ItemDescription>
            </ItemContent>
          </Item>
        </CardContent>
        <CardFooter className="justify-between gap-2">
          <span className="text-muted-foreground">Custom slug: launch</span>
          <Badge variant="secondary">
            <CheckIcon data-icon="inline-start" />
            Ready to share
          </Badge>
        </CardFooter>
      </Card>
      </div>
      </div>
    </section>
    </div>
  )
}
