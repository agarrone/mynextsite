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

export default function Logo({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      data-dark-theme={darkThemeTone[src]}
      className="logo mt-[3px] h-4 w-4 shrink-0 rounded-[3px] object-contain"
    />
  );
}
