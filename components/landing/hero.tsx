import { ArrowDownIcon, CheckIcon, GlobeIcon, Link2Icon, SparklesIcon } from 'lucide-react'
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
    <section
      aria-labelledby="hero-heading"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-6">
        <Badge variant="secondary">
          <SparklesIcon data-icon="inline-start" />
          Simple link shortening
        </Badge>
        <h1
          id="hero-heading"
          className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Short links that are easy to share.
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
      <Card className="w-full max-w-md justify-self-center lg:justify-self-end">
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
          <ArrowDownIcon aria-hidden="true" className="size-4 self-center text-muted-foreground" />
          <Item variant="outline">
            <ItemMedia variant="icon">
              <Link2Icon />
            </ItemMedia>
            <ItemContent className="min-w-0">
              <ItemTitle>Short link</ItemTitle>
              <ItemDescription className="font-mono">shortly.app/launch</ItemDescription>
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
    </section>
  )
}
