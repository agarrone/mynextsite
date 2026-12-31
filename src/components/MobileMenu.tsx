"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import NavLinks from "@/components/NavLinks";
import { ui, type Lang } from "@/content/i18n";
import { playSound } from "@/lib/sounds";

const buttonClass =
  "-ml-2.5 flex h-9 w-9 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]";

export default function MobileMenu({ lang }: { lang: Lang }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => {
          playSound("open");
          dialogRef.current?.showModal();
        }}
        aria-label={ui[lang].openMenu}
        aria-haspopup="dialog"
        className={buttonClass}
      >
        <Menu className="h-4 w-4" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={ui[lang].nav}
        // A click on the backdrop targets the dialog itself.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="mobile-menu"
      >
        <div className="flex h-full flex-col gap-6 px-5 py-5">
          <button
            type="button"
            onClick={() => {
              playSound("close");
              close();
            }}
            aria-label={ui[lang].closeMenu}
            className={buttonClass}
          >
            <X className="h-4 w-4" />
          </button>
          <nav aria-label={ui[lang].nav}>
            <NavLinks lang={lang} onNavigate={close} />
          </nav>
        </div>
      </dialog>
    </div>
  );
}
