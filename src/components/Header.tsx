import { GraduationCap, LogOut, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onLogout: () => void;
}

export function Header({ onLogout }: HeaderProps) {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <div className="w-10 h-10 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <GraduationCap className="w-[22px] h-[22px]" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-light-on-surface truncate">
              EMS – Examination Management System
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant truncate">
              Controller of Examinations · Admin Console
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <span
            role="status"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-sm whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Admin Verified</span>
          </span>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-body text-label-md hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <LogOut className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
