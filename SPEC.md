# PJ1 — Shared Specification (`SPEC.md`)

Everyone on the team—and every AI assistant—must use these **exact names, routes, statuses, and UI copy** so our parallel branches merge cleanly.

## 1. Roles & Hierarchy
- **Roles:** `developer`, `admin`, `receptionist`, `finance`
- **Single Receptionist:** Currently there is **only one receptionist** in the system (no multi-branch receptionist scoping needed in Round 1).
- **Superior & Supervisor:** **HOD** and **CO**.
  - On order creation, the superior is **CC'd** (does *not* approve before booking) and confirms they checked it.
  - On invoice approval, **both HOD and CO** approve (rejections require a mandatory reason, appear on the receptionist dashboard, and allow reply + resend—all logged).
- **Admin:** Lands on `/dashboard` showing module cards (`Receptionist`, `Finance`, `Production Planning` / `"Coming soon"`), can open any module with a `"Back to all modules"` control, and all actions are logged under the `admin` account.
- **Developer:** Sits above `admin` for development/maintenance and can inspect the system, but must get **admin confirmation** before changing business data (single change or temporary full edit access). New features stay developer-only until admin approves release.

## 2. Database Contract (Planned for Round 2/3)
- **Table:** `profiles` (`id`, `full_name`, `role`)
- **Login uses:** `email`, `password` (handled by Supabase Auth)
- **Audit Logs:** Immutable—no role may edit or delete logs.

## 3. Routes
| Route | Primary Role(s) | Purpose |
| :--- | :--- | :--- |
| `/login` | All | Single shared login screen |
| `/dashboard` | `developer`, `admin` | Role shell & module cards |
| `/orders` | `receptionist` | Orders list, in-app email compose, tracking, invoice approvals |
| `/payments` | `finance` | Payment tracking list (newest first) & center blur decision modal |

## 4. Exact UI Copy & Statuses
- **Login failure message:** `"Wrong email or password"` (stay on `/login`)
- **Tracking labels:**
  - Bot reads vendor email: `"Confirmed"` (bot)
  - Receptionist manually checks: `"Verified"` (receptionist)
- **Finance statuses:** `"Pending"`, `"Done"`, `"Rejected"`
  - **Rule:** HOD & CO approve the invoice; Finance pays **externally** and updates PJ1 to confirm whether it is paid or not.
- **Finance modal actions:** `"Payment Done"`, `"Rejected"` (requires mandatory reason), `"Cancel"`

## 5. Email Flow (Confirmed)
- Emails are **composed and sent from inside this app** (custom Compose window: `From` = receptionist email, `To` with autocomplete & saved email history, `CC` = HOD/CO, editable `Subject`, rich-text body, multiple attachments with drag & drop, `Send` / `Save Draft` / `Discard`).
- The app records sent orders and payment requests when sent.
- The email bot reads incoming vendor replies and extracts invoice details, paired with manual receptionist verification.

## 6. Design System
Follow **Modern Corporate Minimal** (`src/app/globals.css`):
- **60-30-10 Rule:** `#FFFFFF` / `#F8FAFC` surfaces, `#0F172A` / `#475569` / `#E2E8F0` text & borders, `#1D4ED8` Corporate Blue accent.
- **Semantic Colors:** Success `#15803D`, Warning `#B45309`, Error `#B91C1C`.
- **Buttons:** Max **one** solid Primary button per section; pair with Secondary or Ghost. Sentence/Title case (no `ALL CAPS`).
- **Font:** `Inter` (`--font-inter`).

## 7. Team Working Rules
- Each person works on their **own Git branch** and opens small Pull Requests.
- Another teammate reviews and asks questions before merging.
- Every person can explain their own part without AI help.
- **Never** commit passwords, API keys, `.env.local`, or real vendor/finance emails to GitHub or AI prompts.
- Enforce permissions on the **server and database (RLS)**—never by hiding buttons on the frontend alone.
