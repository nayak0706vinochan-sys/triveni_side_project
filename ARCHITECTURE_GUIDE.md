# PJ1 Architecture Guide (Round 1 Base)

This guide explains how our starter repository is organized, why we locked shared names first, who owns which file, and how our Round 1 UI stubs connect to Supabase in Round 2.

---

## 1. Folder & File Map

- **`.gitignore`** — Stops Git from uploading `node_modules`, build folders (`.next`), and secret `.env` files while keeping `.env.example` shared.
- **`.env.example`** — Lists the *names* of the environment variables we need (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) with empty values so no real keys ever enter GitHub.
- **`SPEC.md`** — Our shared contract covering roles (`developer`, `admin`, `receptionist`, `finance`), HOD/CO approval rules, single-receptionist setup, routes, exact UI copy, and in-app email rules.
- **`src/lib/constants.ts`** — The single source of truth in code for `ROLES`, `UserRole`, `Profile`, `ROUTES`, `PAYMENT_STATUSES`, and `UI_COPY`.
- **`src/app/globals.css`** — Holds the **Modern Corporate Minimal** design tokens (`--bg-primary`, `--brand-primary`, etc.) and reusable button styles (`.btn-primary`, `.btn-secondary`, `.btn-ghost`).
- **`src/app/layout.tsx`** — Wraps every page with the `Inter` font and default `#FFFFFF` / `#0F172A` corporate styling.
- **`src/app/page.tsx`** — Simple index page linking to the four placeholder routes so anyone can click around easily.
- **`src/app/login/page.tsx`** — Minimal stub for `/login`.
- **`src/app/dashboard/page.tsx`** — Minimal stub for `/dashboard`.
- **`src/app/orders/page.tsx`** — Minimal stub for `/orders`.
- **`src/app/payments/page.tsx`** — Minimal stub for `/payments`.
- **`src/components/auth/LoginForm.tsx`** — Project Manager's assigned login form skeleton.
- **`src/components/shell/RoleShell.tsx`** — Teammate A's assigned role shell and module navigation skeleton.
- **`src/components/ui/StatusBanner.tsx`** — Teammate B's assigned status/alert banner skeleton (plus notes for skeletons, empty states, and the Finance blurred-backdrop modal).

---

## 2. Why We Built This Base First

1. **One shared base:** Everyone starts from the exact same folder layout, `Inter` font, and `globals.css` design tokens so screens look consistent and imports resolve cleanly.
2. **One `src/lib/constants.ts`:** Because everyone imports `ROLES`, `ROUTES`, `PAYMENT_STATUSES`, and `UI_COPY` from one place, nobody accidentally types `"Wrong password"` instead of `"Wrong email or password"`, or `"Approved"` instead of `"Payment Done"`.
3. **Typed props as hand-off slots:** Each component already defines its `Props` interface (`LoginFormProps`, `RoleShellProps`, `StatusBannerProps`) and `// TODO` comments. That lets all three of us build UI pieces **in parallel without editing each other's files**, preventing most Git merge conflicts.

---

## 3. Who Owns What (Strict Boundaries — Round 1)

| Teammate | Assigned File(s) | SHOULD Build (Round 1) | Must NOT Touch |
| :--- | :--- | :--- | :--- |
| **Project Manager (Me)** | `src/components/auth/LoginForm.tsx` | Email/password inputs, empty-field validation, loading/disabled state, and `"Wrong email or password"` display. | `RoleShell.tsx`, `StatusBanner.tsx`, Supabase auth calls, `router.push()`, SQL, or RLS policies. |
| **Teammate A** | `src/components/shell/RoleShell.tsx` | Authenticated layout shell, sign-out button stub, `"Back to all modules"` control for `admin`, and module cards driven by `allowedModules`. | `LoginForm.tsx`, `StatusBanner.tsx`, real Supabase auth/session guards, SQL, or bot/email code. |
| **Teammate B** | `src/components/ui/StatusBanner.tsx` (+ own UI shells) | Reusable status/alert banner, loading skeletons, empty states, and Finance center blurred-backdrop modal (`Payment Done`, `Rejected` with mandatory reason, `Cancel`). | `LoginForm.tsx`, `RoleShell.tsx`, auth redirect logic, email bot parsers, SQL, or RLS policies. |

---

## 4. Git Branching Cheat Sheet

```bash
# 1. Start from the latest main branch
git checkout main
git pull origin main

# 2. Create your own branch (example: pm/login-form)
git checkout -b <your-name>/<short-feature>

# 3. Verify TypeScript and Next.js build cleanly before pushing
npm run build

# (Windows PowerShell note: if script execution blocks npm, run npm.cmd run build)

# 4. Stage, commit, and push your branch
git add .
git commit -m "Build Round 1 <your component>"
git push -u origin <your-name>/<short-feature>

# 5. Open a small Pull Request on GitHub and wait for peer review.
#    Keep your branch up to date with main:
git pull origin main
```

---

## 5. What Happens in Round 2 (and Round 3)

Once our Round 1 UI components merge into `main`, we will connect the `// TODO` seams:

1. **Supabase Auth (`LoginForm.tsx`):** `onSubmit` will call Supabase `signInWithPassword` and pass back `"Wrong email or password"` on failure.
2. **`profiles` Table (`RoleShell.tsx`):** Mock roles will be replaced by a real query to `profiles` (`id`, `full_name`, `role`) so each user lands on the right page and sees only their authorized modules.
3. **In-App Compose & Email Bot:** Orders and payment requests sent from this app will be saved directly to the database on Send. The email bot will read incoming vendor replies and extract invoice info, paired with manual receptionist verification (`Confirmed` by bot, `Verified` by receptionist).
4. **Finance Decision Sync:** Clicking **`Payment Done`** or **`Rejected`** (with mandatory reason) in Finance's modal will update the database, sync to the receptionist dashboard, and record an immutable audit log entry.
5. **Server & Database Security:** Hiding buttons or module cards on the frontend is **not** real security—anyone can still type a URL or call an API directly. In Round 2/3, permissions will be enforced on the server and inside Supabase using **Row Level Security (RLS)** policies.
