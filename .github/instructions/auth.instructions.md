---
applyTo: "**"
---

# Authentication and authorization: Clerk only

Clerk (`@clerk/nextjs`) is the sole source of authentication, sessions, user identity, and authorization in this app. Follow the existing integration in `proxy.ts` and `app/layout.tsx` when generating auth-related code.

- Do not add another auth provider, custom login or signup flow, password storage or hashing, self-issued JWTs, custom session cookies, or a parallel user-identity system. The existing `db/schema.ts` starter `usersTable` is not an authentication source.
- Keep `clerkMiddleware()` in `proxy.ts` and its matcher (including Clerk and API paths); do not move it to `middleware.ts` or rely on proxy alone to protect resources. Do not add deprecated `createRouteMatcher`.
- Keep `<ClerkProvider>` in the root layout. Use Clerk's sign-in, sign-up, and user-management components rather than implementing credential forms.
- Use `await auth()` or `await auth.protect()` from `@clerk/nextjs/server` in Server Components and Server Actions. For interactive auth UI in Client Components, use Clerk hooks from `@clerk/nextjs`. Never import server auth APIs into a Client Component. Use `isAuthenticated` to check a session when a redirect is not appropriate.
- Protect each private page and each Server Action independently before accessing user-owned data or mutating it. A layout-level check or conditional `<Show>` is not an authorization boundary. Public pages and public short-link redirects do not need a session check.
- Obtain the acting user's ID from Clerk, never from client input. Associate user-owned rows with Clerk's `userId` and scope all user-owned reads, updates, and deletes to that ID. Do not use the starter users table's email or numeric ID as proof of identity.
- Follow `data-fetching.instructions.md` for application data reads: an async Server Component obtains Clerk identity, then awaits a `/data` helper that queries with Drizzle and scopes results to that identity. Do not read application database data in Route Handlers, Server Actions, Client Components, or `proxy.ts`. Mutations may use Server Actions but must verify Clerk auth and ownership first.
- With `cacheComponents: true`, put Server Components that call `auth()` or render Clerk `<Show>` inside `<Suspense>`. For a page gated with `auth.protect()`, add a sibling `loading.tsx`. Never read request auth inside `'use cache'`; pass the authenticated `userId` as a cache-key argument.
- Keep Clerk secrets server-side and out of version control; only publishable keys may be exposed to the client.

Example for a protected page (also add `app/dashboard/loading.tsx`):

```tsx
import { auth } from '@clerk/nextjs/server'
import { getLinksForUser } from '@/data/links'

export default async function DashboardPage() {
  const { userId } = await auth.protect()
  const links = await getLinksForUser(userId)
  return <LinkList links={links} />
}
```

The helper and link components in this example illustrate the intended shape; create them only when the feature needs them. For conditional auth UI, use Clerk's `<Show when="signed-in">` / `<Show when="signed-out">` as already done in `app/layout.tsx`.
