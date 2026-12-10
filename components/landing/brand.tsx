import Link from 'next/link'
import { Link2Icon } from 'lucide-react'

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2 font-heading text-base font-semibold">
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Link2Icon className="size-4" />
      </span>
      Shortly
    </Link>
  )
}
