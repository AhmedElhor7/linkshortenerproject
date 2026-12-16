import Link from 'next/link'
import { Link2Icon } from 'lucide-react'

export function Brand() {
  return (
    <Link href="/" className="group/brand flex items-center gap-2 font-heading text-base font-semibold">
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-[0_0_18px_-2px_var(--primary)] transition-transform duration-300 ease-snappy group-hover/brand:rotate-[-12deg] group-hover/brand:scale-110">
        <Link2Icon className="size-4" />
      </span>
      Shortly
    </Link>
  )
}
