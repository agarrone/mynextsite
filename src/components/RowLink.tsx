import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & { href: string };

/** Row of a GlidingList that is one large link, opened in a new tab. */
export default function RowLink({ className = "", ...props }: Props) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noreferrer"
      data-row
      className={`row-link -mx-2 block rounded-lg px-2 ${className}`}
    />
  );
}
