This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Link data model

The Drizzle schema in `db/schema.ts` defines `links` and `link_clicks`. Short codes are globally unique, case-sensitive, and limited to 1-64 letters, digits, hyphens, or underscores. Links can expire or be disabled. A nullable `user_id` identifies the Clerk owner; links without an owner are anonymous and cannot be claimed or managed from an account. The application must validate destination URLs and reserved route names before creating links, and scope private reads and writes to the authenticated Clerk user.

Each successful redirect should add one `link_clicks` row when click tracking is implemented; total clicks are counted from these rows rather than stored separately. Deleting a link also deletes its click history. Click rows can include raw IP addresses and user agents and persist until the link is deleted; establish appropriate notice, access controls, and a production retention policy before collecting this data. The current landing-page copy says an account is required to create links and will need updating when anonymous creation is added. No migration or database update is included here.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
