"use client";

import { Download, FileText, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState, type MouseEvent } from "react";
import { ui, type Lang } from "@/content/i18n";
import { playSound } from "@/lib/sounds";

// The PDF engine is only downloaded when the reader opens.
const PdfPages = dynamic(() => import("@/components/PdfPages"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto max-w-[800px]">
      <div className="pdf-page" />
    </div>
  ),
});

const iconClass =
  "flex h-9 w-9 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]";

export default function PdfReader({
  file,
  fallbackUrl,
  lang,
}: {
  file: string;
  fallbackUrl: string;
  lang: Lang;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const fileName = file.split("/").pop();
  const close = () => dialogRef.current?.close();

  const open = (event: MouseEvent) => {
    // Cmd, Ctrl or Shift + click keeps opening the file in a tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    playSound("open");
    setOpened(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <a
        href={file}
        onClick={open}
        aria-haspopup="dialog"
        className="mt-0.5 inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline"
      >
        <FileText className="h-4 w-4" />
        PDF
      </a>

      <dialog
        ref={dialogRef}
        aria-label={fileName}
        // A click on the backdrop targets the dialog itself.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="pdf-reader"
      >
        <div className="flex w-full min-w-0 flex-col px-2.5 pb-2.5">
          <div className="flex shrink-0 items-center py-1.5 pl-2.5">
            <p className="min-w-0 flex-1 truncate">{fileName}</p>
            <a
              href={file}
              download
              aria-label={ui[lang].pdfDownload}
              className={iconClass}
            >
              <Download className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                playSound("close");
                close();
              }}
              aria-label={ui[lang].pdfClose}
              className={iconClass}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="pdf-scroll" tabIndex={0}>
            {opened && (
              <PdfPages file={file} fallbackUrl={fallbackUrl} lang={lang} />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
