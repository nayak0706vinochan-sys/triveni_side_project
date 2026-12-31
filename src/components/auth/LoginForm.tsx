'use client';

export interface LoginFormProps {
  onSubmit: (email: string, password: string) => void | Promise<void>;
  errorMessage: string | null;
}

export function LoginForm({ onSubmit, errorMessage }: LoginFormProps) {
  // TODO (Teammate A): pass signInWithPassword handler via onSubmit prop
  // TODO (Teammate B): align alert/banner styling with shared StatusBanner
  void onSubmit;

  return (
    <div className="rounded-[12px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
      <p className="text-sm text-[#475569]">
        LoginForm placeholder (Owner: Project Manager)
      </p>
      {errorMessage ? (
        <p role="alert" className="mt-2 text-sm text-[#B91C1C]">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
