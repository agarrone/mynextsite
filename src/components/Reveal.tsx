import type { CSSProperties, ReactNode } from "react";

type Props = {
  /** Position in the sequence: 0 appears first. */
  order: number;
  className?: string;
  children: ReactNode;
};

/** Block that fades in, out of a slight blur, after the ones before it. */
export default function Reveal({ order, className = "", children }: Props) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ "--order": order } as CSSProperties}
    >
      {children}
    </div>
  );
}
