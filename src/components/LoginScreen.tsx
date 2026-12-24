import { GraduationCap, LogIn } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface LoginScreenProps {
  onSignIn: () => void;
}

export function LoginScreen({ onSignIn }: LoginScreenProps) {
  const [email, setEmail] = useState('controller@college.edu');
  const [password, setPassword] = useState('••••••••••');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSignIn();
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col items-center justify-center p-gutter-md">
      <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-col items-center text-center gap-gutter-sm">
          <div className="w-12 h-12 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center">
            <GraduationCap className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              EMS Admin Console
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Sign in as Controller of Examinations to manage student approvals and semester results.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Institutional Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-light-on-surface">
              Password
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-lg bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            <LogIn className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Sign In to Admin Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  );
}
