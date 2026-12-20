# ABC Industries — Business Command Centre

A Vercel-deployable Next.js foundation for the ABC Industries manufacturing management platform.

## What is included

- Responsive Corporate Blue executive dashboard and navigation for the 20 requested business modules.
- Clearly labelled preview metrics and sample order rows (not connected to real company records).
- Module roadmap screens that explicitly identify functionality not yet implemented.
- Supabase browser-client helper and a foundational PostgreSQL migration with organization-scoped tables and baseline RLS policies.
- Environment template and Vercel configuration.

## Important implementation status

This ZIP is a **deployable application foundation**, not the completed ERP described in the master development prompt. The executive overview is a UI preview using illustrative data. The module pages are roadmap/foundation screens. CRUD workflows, Supabase authentication screens, role/department authorization, Excel migration, transactional inventory, accounting, PDF generation, AI analysis, production workflows, and automated tests still need implementation and verification. Do not use the preview numbers for business decisions or enter live business data until those controls are built and tested.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The dashboard preview can render without Supabase credentials.

## Connect Supabase

1. Create a Supabase project.
2. Copy the Project URL and anon/public key into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Review `supabase/migrations/0001_initial_schema.sql` and apply it to the new project using the Supabase SQL Editor or Supabase CLI.
4. Implement the organization bootstrap and profile provisioning flow before inviting users. Do not manually expose service-role credentials in the browser.

The migration creates a foundational schema and baseline organization RLS. It is not a complete authorization policy set: role-specific and department-specific permissions, controlled financial operations, audit triggers, storage policies, and negative security tests are required before production use.

## Deploy to Vercel

### GitHub method

1. Create a GitHub repository and push this project.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the framework preset as **Next.js**.
4. Add the two Supabase environment variables to the Vercel project (Production, Preview and Development as appropriate).
5. Deploy. Vercel uses `npm install` and `npm run build`.

### Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

## Suggested next development sequence

1. Authentication, organization onboarding, profiles, roles, permission matrix and RLS tests.
2. Customer master, CRM, quotations and customer orders.
3. Design release, production jobs/logs, configurable machines, quality and partial dispatch.
4. Inventory ledger and procurement with transaction-safe stock updates.
5. Finance, invoice/payment workflows, expenses and order costing with decimal arithmetic.
6. Excel import preview/mapping/reconciliation and exports.
7. Central KPI service, reports, notifications and AI analyst with server-side authorized data access.
8. Automated unit, integration, end-to-end and security tests; backups, monitoring and UAT.

## Business defaults

- Organization: ABC Industries
- Departments: Design & Development; Forging and Production; Quality & Dispatch
- Currency: INR (₹)
- Financial year: 1 April – 31 March
- Timezone: Asia/Kolkata
- Machine count: configurable; no machine count is hardcoded

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm start` — run production server

## Security notes

- Never commit `.env.local` or service-role/API secrets.
- The Supabase anon key is intended for browser use only when RLS is correctly configured.
- Do not enable public access to customer, employee, finance or production data.
- Configure backups and restore testing before production onboarding.
