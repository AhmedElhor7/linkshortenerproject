import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/motion/reveal'

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <Reveal className="flex flex-col items-start gap-3">
      <Badge variant="outline" className="font-mono tracking-wider uppercase">
        {eyebrow}
      </Badge>
      <h2 id={id} className="font-heading text-3xl font-semibold tracking-tight text-balance text-fade sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-2xl text-lg text-pretty text-muted-foreground">{description}</p>
    </Reveal>
  )
}
