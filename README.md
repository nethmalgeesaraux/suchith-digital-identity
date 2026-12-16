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

## Admin access

The admin routes use a server-verified, signed, HTTP-only session. There is no public registration. Configure these server-only variables in `.env.local` (or your hosting provider's secret manager):

- `ADMIN_EMAIL`: the permitted administrator email.
- `ADMIN_PASSWORD_HASH`: a scrypt hash encoded as `<salt hex>:<hash hex>`.
- `ADMIN_SESSION_SECRET`: at least 32 random bytes, encoded as text.

Create a password hash with Node.js, replacing the example password locally:

```bash
node -e "const c=require('node:crypto');const s=c.randomBytes(16);const h=c.scryptSync(process.argv[1],s,64);console.log(s.toString('hex')+':'+h.toString('hex'))" "replace-with-a-long-unique-password"
```

Generate the session secret with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Copy `.env.example` to `.env.local`, fill in the values, and restart the server. Use HTTPS in production. The dashboard currently provides a read-only overview because this project has no database, content API, or media storage configured.

When running `npm run dev` without admin credentials configured, the login page offers a clearly labeled local preview. It sets a development-only preview cookie so you can open the dashboard before connecting Supabase. This preview is not authentication, is rejected by production builds, and exposes no content editing or upload operations. Configure real server-side auth before deployment.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
