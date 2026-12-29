"use client";

import {
  TextLayer,
  type PDFDocumentProxy,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import { useEffect, useRef, useState } from "react";

type PageLink = {
  href: string;
  style: { left: string; top: string; width: string; height: string };
};

/** One sheet: the drawn page, its selectable text and its web links. */
export default function PdfPage({
  pdf,
  number,
  width,
}: {
  pdf: PDFDocumentProxy;
  number: number;
  width: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(1 / Math.SQRT2);
  const [links, setLinks] = useState<PageLink[]>([]);

  useEffect(() => {
    let cancelled = false;
    let stop = () => {};

    const draw = async () => {
      const page = await pdf.getPage(number);
      const canvas = canvasRef.current;
      const textContainer = textRef.current;
      if (cancelled || !canvas || !textContainer) return;

      const natural = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: width / natural.width });
      const density = Math.max(window.devicePixelRatio || 1, 2);
      setRatio(natural.width / natural.height);

      canvas.width = Math.floor(viewport.width * density);
      canvas.height = Math.floor(viewport.height * density);
      const drawing = page.render({
        canvas,
        viewport,
        transform: [density, 0, 0, density, 0, 0],
      });

      textContainer.replaceChildren();
      textContainer.style.setProperty(
        "--total-scale-factor",
        String(viewport.scale),
      );
      const text = new TextLayer({
        textContentSource: page.streamTextContent(),
        container: textContainer,
        viewport,
      });
      stop = () => {
        drawing.cancel();
        text.cancel();
      };

      const [annotations] = await Promise.all([
        page.getAnnotations(),
        drawing.promise,
        text.render(),
      ]);
      if (cancelled) return;

      setLinks(
        annotations
          .filter((annotation) => annotation.url)
          .map((annotation) => {
            const [left, bottom, right, top] = annotation.rect;
            const [x1, y1] = natural.convertToViewportPoint(left, top);
            const [x2, y2] = natural.convertToViewportPoint(right, bottom);
            return {
              href: annotation.url,
              style: {
                left: `${(Math.min(x1, x2) / natural.width) * 100}%`,
                top: `${(Math.min(y1, y2) / natural.height) * 100}%`,
                width: `${(Math.abs(x2 - x1) / natural.width) * 100}%`,
                height: `${(Math.abs(y2 - y1) / natural.height) * 100}%`,
              },
            };
          }),
      );
    };

    draw().catch((error) => {
      // Closing or resizing the reader cancels the drawing in progress.
      if (!cancelled) console.error(error);
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, [pdf, number, width]);

  return (
    <div className="pdf-page" style={{ aspectRatio: ratio }}>
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
      <div ref={textRef} className="pdf-text" />
      {links.map((link, index) => (
        <a
          key={index}
          href={link.href}
          aria-label={link.href}
          target="_blank"
          rel="noreferrer"
          className="absolute"
          style={link.style}
        />
      ))}
    </div>
  );
}
