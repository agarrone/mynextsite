/**
 * Logos too dark for the dark theme, lightened there (see globals.css):
 * "white" turns the whole drawing white,
 * "light" turns a black drawing into its light version,
 * "brighter" only raises the brightness of a dark background.
 */
const darkThemeTone: Record<string, "white" | "light" | "brighter"> = {
  "/logos/datagouv.png": "white",
  "/logos/insee.svg": "light",
  "/logos/gestion-crise.png": "brighter",
  "/logos/sorbonne.png": "brighter",
  "/logos/sharing-reuse.png": "brighter",
  "/work/openfisca.png": "brighter",
};

type Props = {
  src: string;
  /** Within a sentence, instead of at the start of a row. */
  isInline?: boolean;
};

export default function Logo({ src, isInline = false }: Props) {
  return (
    <img
      src={src}
      alt=""
      data-dark-theme={darkThemeTone[src]}
      className={`logo shrink-0 rounded-[3px] object-contain ${
        isInline ? "mr-[5px] inline-block h-[13px] w-[13px] align-[-1px]" : "mt-[3px] h-4 w-4"
      }`}
    />
  );
}
