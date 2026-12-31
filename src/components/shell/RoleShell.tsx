'use client';

import type { ReactNode } from 'react';

export interface RoleShellProps {
  allowedModules: string[];
  children: ReactNode;
}

export function RoleShell({ allowedModules, children }: RoleShellProps) {
  // TODO (Auth/Backend): connect sign-out button and server session guard
  // TODO (Database/Me): replace mock user/role props with verified profiles row

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="border-b border-[#E2E8F0] bg-[#FFFFFF] px-6 py-4">
        <p className="text-sm text-[#475569]">
          RoleShell placeholder — Allowed modules:{' '}
          {allowedModules.join(', ') || 'none'}
        </p>
      </header>
      <main className="mx-auto max-w-[1200px] p-6">{children}</main>
    </div>
  );
}
