import { ViewTransition, type ReactNode } from "react";

type Props = {
  /** The frog takes the space above the title. */
  hasFrog?: boolean;
  children: ReactNode;
};

/** Common frame of every page, with the transition from one page to the next. */
export default function PageShell({ hasFrog = false, children }: Props) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div className="flex min-h-screen justify-center bg-[var(--background)] text-[var(--text-primary)]">
        <main
          // Next to the menu, every title is level with its first item.
          className={`w-full max-w-[640px] px-7 pb-24 pt-28 text-sm sm:px-8 ${hasFrog ? "" : "lg:pt-[204px]"}`}
        >
          {children}
        </main>
      </div>
    </ViewTransition>
  );
}
