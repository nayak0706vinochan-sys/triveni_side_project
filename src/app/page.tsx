import Link from "next/link";
import { ROUTES } from "@/lib/constants";

const navItems = [
  { href: ROUTES.login, label: "/login", description: "Shared login screen" },
  { href: ROUTES.dashboard, label: "/dashboard", description: "Admin / Developer role shell & module cards" },
  { href: ROUTES.orders, label: "/orders", description: "Receptionist orders & compose workflow" },
  { href: ROUTES.payments, label: "/payments", description: "Finance payment tracking dashboard" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1200px] px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#1D4ED8]">PJ1 — Round 1 Base</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#0F172A]">
          Order, Vendor &amp; Payment Tracking System
        </h1>
        <p className="mt-3 text-base text-[#475569]">
          Clean starter skeleton for parallel Round 1 frontend development. Choose a placeholder route below to preview it.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-colors hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
          >
            <h2 className="text-lg font-semibold text-[#0F172A]">{item.label}</h2>
            <p className="mt-1 text-sm text-[#475569]">{item.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
