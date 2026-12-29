import { ViewTransition, type ReactNode } from "react";

/** Common frame of every page, with the transition from one page to the next. */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div className="flex min-h-screen justify-center bg-[var(--background)] text-[var(--text-primary)]">
        <main className="w-full max-w-[640px] px-7 pb-24 pt-28 text-sm sm:px-8">
          {children}
        </main>
      </div>
    </ViewTransition>
  );
}
