# CareSync client

JavaScript and JSX starter for a specialist booking platform. It uses Next.js App Router, React, Tailwind CSS v4, a shadcn-compatible button and component configuration, Lucide and Sonner. Motion is installed for later animations.

## Local development

Use Node.js 24. In this folder run `npm ci`, then `npm run dev`. Visit http://localhost:3000 and run the matching Express app on port 5000. Run `npm run lint` and `npm run build` before deployment. The production command is `npm start`.

The optional .env.local.example shows how to override the API address. Browser variables are public. Keep secrets on the server.

## Starter structure

- src/app/page.jsx is a temporary workspace and API check. Replace it with the home page.
- src/app/(public) and src/app/(account) organize pages without changing URLs.
- src/app/dashboard contains separate patient, operator and admin route trees. All are public placeholders with no live data. Add session and role enforcement before connecting them.
- src/config/pages.json lists preview links. Delete the directory and starter components once the real pages replace them.
- src/lib/api.js centralizes requests to Express. src/components/ui holds reusable interface components.

## Submission checklist

Replace this starter overview with implemented features, screenshots where useful, the verified live URL, local configuration steps and a table of assignment-only demo logins for admin, operator and patient. No accounts exist yet. Use fictional data and isolated demo credentials. Test route reloads, mobile layout and sign-in persistence.
