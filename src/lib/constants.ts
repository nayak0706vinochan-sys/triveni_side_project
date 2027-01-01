export const ROLES = [
  'developer',
  'admin',
  'receptionist',
  'finance',
] as const;

export type UserRole = (typeof ROLES)[number];

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
}

export const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
  orders: '/orders',
  payments: '/payments',
} as const;

export const APPROVERS = [
  'HOD',
  'CO',
] as const;

export type Approver = (typeof APPROVERS)[number];

// Receptionist scope (v2): one receptionist for now; branch scoping pending final confirmation.

export const PAYMENT_STATUSES = [
  'Pending',
  'Done',
  'Rejected',
] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const UI_COPY = {
  loginFailure: 'Wrong email or password',
  tracking: {
    bot: 'Confirmed',
    receptionist: 'Verified',
  },
  financeActions: {
    paymentDone: 'Payment Done',
    rejected: 'Rejected', // requires mandatory reason in Finance modal
    cancel: 'Cancel',
  },
} as const;
