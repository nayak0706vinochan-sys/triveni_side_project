'use client';

/*
 * Teammate B — Additional owned UI shells to build on your branch:
 * - Loading skeletons
 * - Empty states
 * - Finance blurred-backdrop modal (center-screen) with:
 *   - "Payment Done" (Finance confirms external payment was completed)
 *   - "Rejected" (opens a mandatory reason input box)
 *   - "Cancel" (closes modal with no status change)
 * Note: Superiors (HOD & CO) handle invoice approval; Finance tracks payment completion.
 * Note: Currently there is only one receptionist (no multi-branch filter needed in Round 1).
 */

export type StatusBannerVariant = 'info' | 'success' | 'warning' | 'error';

export interface StatusBannerProps {
  message: string | null;
  variant?: StatusBannerVariant;
}

export function StatusBanner({ message, variant = 'info' }: StatusBannerProps) {
  // TODO (Backend/Finance): wire modal submit to audited status update
  // TODO (Database/Me): connect server-verified scope if multiple branches are added later

  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      data-variant={variant}
      className="rounded-[8px] border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0F172A]"
    >
      {message}
    </div>
  );
}
