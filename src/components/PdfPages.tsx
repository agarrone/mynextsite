"use client";

import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import { useEffect, useRef, useState } from "react";
import PdfPage from "@/components/PdfPage";
import { ui, type Lang } from "@/content/i18n";

GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

/** All the pages of a PDF, one under the other, as wide as their container. */
export default function PdfPages({
  file,
  fallbackUrl,
  lang,
}: {
  file: string;
  fallbackUrl: string;
  lang: Lang;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const loading = getDocument({ url: file });
    let cancelled = false;
    loading.promise.then(
      (loaded) => !cancelled && setPdf(loaded),
      () => !cancelled && setFailed(true),
    );
    return () => {
      cancelled = true;
      loading.destroy();
    };
  }, [file]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="mx-auto flex max-w-[800px] flex-col gap-4">
      {failed && (
        <p className="py-16 text-center text-[var(--text-muted)]">
          {ui[lang].pdfError}{" "}
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--text-primary)] underline"
          >
            {ui[lang].pdfOpenElsewhere}
          </a>
        </p>
      )}
      {!pdf && !failed && <div className="pdf-page" />}
      {pdf &&
        width > 0 &&
        Array.from({ length: pdf.numPages }, (_, index) => (
          <PdfPage key={index} pdf={pdf} number={index + 1} width={width} />
        ))}
    </div>
  );
}
