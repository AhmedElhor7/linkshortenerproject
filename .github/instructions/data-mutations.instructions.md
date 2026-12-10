---
applyTo: "**"
---

# Data mutations

All application data mutations (creates, updates, deletes) must follow this path:

Client Component -> Server Action -> `/data` helper -> Drizzle ORM -> database

- Perform mutations only through Server Actions. Do not mutate data in Route Handlers, API routes, Server Components during render, `proxy.ts`, or Client Components.
- Define Server Actions in dedicated files marked with `"use server"` at the top (for example, `app/dashboard/actions.ts`), and call them from Client Components (`"use client"`), e.g. from event handlers or `useTransition`.
- Give every Server Action explicit, strict TypeScript parameter types (an object or primitives). Never use `FormData` as a parameter type; read form values in the Client Component and pass a typed object instead. Do not use `any` or loosely typed records.
- Validate all arguments with a Zod schema at the start of the action, before any other work. Use `schema.safeParse()` and return a typed error result on failure; derive argument types from the schema with `z.infer` so types and validation stay in sync. TypeScript types are not runtime validation — always validate, because Server Actions are publicly reachable endpoints.
- After validation, verify Clerk auth with `await auth()` / `await auth.protect()` from `@clerk/nextjs/server` and get the `userId` from Clerk, never from client input (see `auth.instructions.md`).
- Server Actions must call helper functions from the repository-root `/data` directory to write to the database. Never use Drizzle, the `db` client, or raw SQL directly in a Server Action.
- Put mutation helpers alongside read helpers, organized by domain (for example, `/data/links.ts`). Helpers wrap Drizzle ORM queries using `@/db` and `@/db/schema`, accept typed arguments (including the owning `userId`), scope updates and deletes to that user, and return resolved, typed results. Do not write raw SQL in helpers; use Drizzle's query builder. Do not mark helpers with `"use server"`.
- Return a small, serializable, typed result from actions (for example, `{ success: true, data }` or `{ success: false, error }`) rather than throwing for expected validation or authorization failures. Do not return database clients, query builders, or sensitive fields.
- Revalidate affected data after a successful mutation as appropriate (for example, `revalidatePath` / `updateTag`), following the installed Next.js docs in `node_modules/next/dist/docs/`.

Zod must be installed (`npm install zod`) before writing the first Server Action.

Example:

```ts
// data/links.ts
import { db } from '@/db'
import { linksTable } from '@/db/schema'

export async function createLink(userId: string, input: { url: string; slug: string }) {
  const [link] = await db.insert(linksTable).values({ ...input, userId }).returning()
  return link
}
```

```ts
// app/dashboard/actions.ts
'use server'

import { z } from 'zod'
import { auth } from '@clerk/nextjs/server'
import { revalidatePath } from 'next/cache'
import { createLink } from '@/data/links'

const createLinkSchema = z.object({
  url: z.url(),
  slug: z.string().min(1).max(50),
})

type CreateLinkInput = z.infer<typeof createLinkSchema>

export async function createLinkAction(input: CreateLinkInput) {
  const parsed = createLinkSchema.safeParse(input)
  if (!parsed.success) return { success: false as const, error: 'Invalid input' }

  const { userId } = await auth()
  if (!userId) return { success: false as const, error: 'Unauthorized' }

  const link = await createLink(userId, parsed.data)
  revalidatePath('/dashboard')
  return { success: true as const, data: { id: link.id } }
}
```

```tsx
// app/dashboard/create-link-form.tsx
'use client'

import { useTransition } from 'react'
import { createLinkAction } from './actions'

export function CreateLinkForm() {
  const [isPending, startTransition] = useTransition()
  // collect typed values from inputs, then:
  // startTransition(() => createLinkAction({ url, slug }))
}
```

The table, helper, and component names in these examples illustrate the intended shape; create them only when the feature needs them.
