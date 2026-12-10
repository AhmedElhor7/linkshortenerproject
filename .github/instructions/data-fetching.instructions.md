---
applyTo: "**"
---

# Data fetching

All application data reads must follow this path:

Server Component -> `/data` helper -> Drizzle ORM -> database

- Fetch data only from async Server Components. Import a helper from the repository-root `/data` directory and await its result.
- Put all database query logic in `/data` helpers, organized by domain (for example, `/data/links.ts`). Helpers should wrap Drizzle queries and return resolved, typed results rather than query builders or database clients.
- Use the existing database client from `@/db` and schema from `@/db/schema` inside helpers. Keep these helpers server-only; do not mark them with `"use server"` (which is for Server Actions).
- Never use Drizzle, the database client, or raw SQL directly in Server Components.
- Do not fetch data in Client Components, effects, hooks, or browser event handlers. Do not use Route Handlers, API routes, Server Actions, middleware, or proxy as alternative data-fetching entry points, and do not call an internal API endpoint to read database data.
- Pass only the necessary, safe, serializable results from Server Components to Client Components as props.

These rules apply to data reads; they do not prescribe how to perform mutations.
