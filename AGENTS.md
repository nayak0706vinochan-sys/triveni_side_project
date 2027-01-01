<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## PJ1 Shared Context (v2)

Follow `SPEC.md` and `src/lib/constants.ts` as the single source of truth. Do not rename contract identifiers.

- **Stack:** Next.js (App Router, `src/` directory), TypeScript, Tailwind CSS, Supabase (Auth, Postgres, RLS), GitHub.
- **Roles (`ROLES` / `UserRole`):** `developer`, `admin`, `receptionist`, `finance`.
- **Database contract (Round 2/3):** `profiles` (`id`, `full_name`, `role`). Audit logs are never editable or deletable by any role.
- **Routes (`ROUTES`):** `/login`, `/dashboard`, `/orders`, `/payments`.
- **Auth inputs:** `email`, `password`.
- **Exact UI copy (`UI_COPY`):**
  - Login failure: `"Wrong email or password"` (stay on `/login`).
  - Tracking labels: `"Confirmed"` (bot), `"Verified"` (receptionist).
  - Finance popup actions: `"Payment Done"`, `"Rejected"` (requires mandatory reason), `"Cancel"`.
  - Finance statuses (`PAYMENT_STATUSES`): `"Pending"`, `"Done"`, `"Rejected"`.
- **Approvers & Scope (v2):**
  - Approvers: **HOD** and **CO** (invoice rejections require a reason and allow receptionist reply + resend, all logged).
  - Receptionist scope: **one receptionist for now** (exact branch-scoping rules remain pending final confirmation).
  - Open questions (keep as placeholders until confirmed): whether "superior" and "CO" overlap or stay distinct, branch-scoping/cross-branch billing rules, and full change/cancel/refund/duplicate-invoice edge cases.
- **Design System:** Modern Corporate Minimal (60-30-10) tokens in `src/app/globals.css` (`#FFFFFF` / `#F8FAFC`, `#0F172A` / `#475569`, `#E2E8F0` / `#CBD5E1`, `#1D4ED8` accent, `Inter` font, `8px` button radius, `12px` card radius, `2px solid #93C5FD` focus ring).
- **Round 1 File Boundaries (Do Not Cross):**
  - **PM:** `src/components/auth/LoginForm.tsx`
  - **Teammate A:** `src/components/shell/RoleShell.tsx`
  - **Teammate B:** `src/components/ui/StatusBanner.tsx` (+ loading skeletons, empty states, Finance modal)
  - Keep all `// TODO` seams intact. Do not write Supabase auth calls, `signOut()`, redirects, SQL migrations, RLS policies, or email-bot code during Round 1 UI tasks.
- **Security Rules:** Enforce access control on the server and database (RLS)—never rely on hiding UI buttons alone. Never commit or paste real secrets, passwords, API keys, `.env.local`, or real vendor/finance emails.

