/*
 * Raised arm and flag, on the grid of the frog images (see FrogFlag.tsx):
 * two drawings per flag, for the wind. One path per colour.
 */
export const flagDrawings: Record<"fr" | "en", Record<string, string>[]> = {
  fr: [
    {
      "#e6be46":
        "M55 1h1v1h-1z",
      "#121212":
        "M59 1h3v1h-3zM56 2h3v1h-3zM62 2h3v1h-3zM68 2h5v1h-5zM65 3h3v1h-3zM73 3h1v1h-1zM73 4h1v1h-1zM73 5h1v1h-1zM73 6h1v1h-1zM73 7h1v1h-1zM73 8h1v1h-1zM73 9h1v1h-1zM73 10h1v1h-1zM73 11h1v1h-1zM73 12h1v1h-1zM59 13h3v1h-3zM73 13h1v1h-1zM56 14h3v1h-3zM62 14h3v1h-3zM68 14h5v1h-5zM65 15h3v1h-3zM53 29h4v1h-4zM52 30h1v1h-1zM57 30h1v1h-1zM52 31h1v1h-1zM57 31h1v1h-1zM52 32h1v1h-1zM57 32h1v1h-1zM52 33h6v1h-6zM51 34h2v1h-2zM56 34h1v1h-1zM50 35h2v1h-2zM56 35h1v1h-1zM48 36h2v1h-2zM46 37h2v1h-2zM44 38h2v1h-2zM53 38h2v1h-2zM43 39h1v1h-1zM51 39h2v1h-2zM43 40h1v1h-1zM49 40h2v1h-2zM43 41h1v1h-1zM47 41h2v1h-2zM44 42h3v1h-3z",
      "#6e482d":
        "M55 2h1v1h-1zM55 3h1v1h-1zM55 4h1v1h-1zM55 5h1v1h-1zM55 6h1v1h-1zM55 7h1v1h-1zM55 8h1v1h-1zM55 9h1v1h-1zM55 10h1v1h-1zM55 11h1v1h-1zM55 12h1v1h-1zM55 13h1v1h-1zM55 14h1v1h-1zM55 15h1v1h-1zM55 16h1v1h-1zM55 17h1v1h-1zM55 18h1v1h-1zM55 19h1v1h-1zM55 20h1v1h-1zM55 21h1v1h-1zM55 22h1v1h-1zM55 23h1v1h-1zM55 24h1v1h-1zM55 25h1v1h-1zM55 26h1v1h-1zM55 27h1v1h-1zM55 28h1v1h-1zM55 34h1v1h-1zM55 35h1v1h-1zM55 36h1v1h-1zM55 37h1v1h-1zM55 38h1v1h-1z",
      "#26408b":
        "M59 2h3v1h-3zM56 3h6v1h-6zM56 4h6v1h-6zM56 5h6v1h-6zM56 6h6v1h-6zM56 7h6v1h-6zM56 8h6v1h-6zM56 9h6v1h-6zM56 10h6v1h-6zM56 11h6v1h-6zM56 12h6v1h-6zM56 13h3v1h-3z",
      "#fffffa":
        "M62 3h3v1h-3zM62 4h5v1h-5zM62 5h5v1h-5zM62 6h5v1h-5zM62 7h5v1h-5zM62 8h5v1h-5zM62 9h5v1h-5zM62 10h5v1h-5zM62 11h5v1h-5zM62 12h5v1h-5zM62 13h5v1h-5zM65 14h2v1h-2z",
      "#c8313e":
        "M68 3h5v1h-5zM67 4h6v1h-6zM67 5h6v1h-6zM67 6h6v1h-6zM67 7h6v1h-6zM67 8h6v1h-6zM67 9h6v1h-6zM67 10h6v1h-6zM67 11h6v1h-6zM67 12h6v1h-6zM67 13h6v1h-6zM67 14h1v1h-1z",
      "#87bf48":
        "M53 30h1v1h-1zM55 30h2v1h-2zM53 31h4v1h-4zM53 32h3v1h-3zM53 34h2v1h-2zM52 35h2v1h-2zM50 36h4v1h-4zM48 37h4v1h-4zM46 38h4v1h-4zM44 39h4v1h-4zM44 40h2v1h-2z",
      "#acdd92":
        "M54 30h1v1h-1z",
      "#4b8b42":
        "M56 32h1v1h-1zM54 35h1v1h-1zM54 36h1v1h-1zM52 37h3v1h-3zM50 38h3v1h-3zM48 39h3v1h-3zM46 40h3v1h-3zM44 41h3v1h-3z",
    },
    {
      "#e6be46":
        "M55 1h1v1h-1z",
      "#121212":
        "M70 1h3v1h-3zM56 2h3v1h-3zM62 2h8v1h-8zM73 2h1v1h-1zM59 3h3v1h-3zM73 3h1v1h-1zM73 4h1v1h-1zM73 5h1v1h-1zM73 6h1v1h-1zM73 7h1v1h-1zM73 8h1v1h-1zM73 9h1v1h-1zM73 10h1v1h-1zM73 11h1v1h-1zM73 12h1v1h-1zM70 13h3v1h-3zM56 14h3v1h-3zM62 14h8v1h-8zM59 15h3v1h-3zM53 29h4v1h-4zM52 30h1v1h-1zM57 30h1v1h-1zM52 31h1v1h-1zM57 31h1v1h-1zM52 32h1v1h-1zM57 32h1v1h-1zM52 33h6v1h-6zM51 34h2v1h-2zM56 34h1v1h-1zM50 35h2v1h-2zM56 35h1v1h-1zM48 36h2v1h-2zM46 37h2v1h-2zM44 38h2v1h-2zM53 38h2v1h-2zM43 39h1v1h-1zM51 39h2v1h-2zM43 40h1v1h-1zM49 40h2v1h-2zM43 41h1v1h-1zM47 41h2v1h-2zM44 42h3v1h-3z",
      "#6e482d":
        "M55 2h1v1h-1zM55 3h1v1h-1zM55 4h1v1h-1zM55 5h1v1h-1zM55 6h1v1h-1zM55 7h1v1h-1zM55 8h1v1h-1zM55 9h1v1h-1zM55 10h1v1h-1zM55 11h1v1h-1zM55 12h1v1h-1zM55 13h1v1h-1zM55 14h1v1h-1zM55 15h1v1h-1zM55 16h1v1h-1zM55 17h1v1h-1zM55 18h1v1h-1zM55 19h1v1h-1zM55 20h1v1h-1zM55 21h1v1h-1zM55 22h1v1h-1zM55 23h1v1h-1zM55 24h1v1h-1zM55 25h1v1h-1zM55 26h1v1h-1zM55 27h1v1h-1zM55 28h1v1h-1zM55 34h1v1h-1zM55 35h1v1h-1zM55 36h1v1h-1zM55 37h1v1h-1zM55 38h1v1h-1z",
      "#c8313e":
        "M70 2h3v1h-3zM67 3h6v1h-6zM67 4h6v1h-6zM67 5h6v1h-6zM67 6h6v1h-6zM67 7h6v1h-6zM67 8h6v1h-6zM67 9h6v1h-6zM67 10h6v1h-6zM67 11h6v1h-6zM67 12h6v1h-6zM67 13h3v1h-3z",
      "#26408b":
        "M56 3h3v1h-3zM56 4h6v1h-6zM56 5h6v1h-6zM56 6h6v1h-6zM56 7h6v1h-6zM56 8h6v1h-6zM56 9h6v1h-6zM56 10h6v1h-6zM56 11h6v1h-6zM56 12h6v1h-6zM56 13h6v1h-6zM59 14h3v1h-3z",
      "#fffffa":
        "M62 3h5v1h-5zM62 4h5v1h-5zM62 5h5v1h-5zM62 6h5v1h-5zM62 7h5v1h-5zM62 8h5v1h-5zM62 9h5v1h-5zM62 10h5v1h-5zM62 11h5v1h-5zM62 12h5v1h-5zM62 13h5v1h-5z",
      "#87bf48":
        "M53 30h1v1h-1zM55 30h2v1h-2zM53 31h4v1h-4zM53 32h3v1h-3zM53 34h2v1h-2zM52 35h2v1h-2zM50 36h4v1h-4zM48 37h4v1h-4zM46 38h4v1h-4zM44 39h4v1h-4zM44 40h2v1h-2z",
      "#acdd92":
        "M54 30h1v1h-1z",
      "#4b8b42":
        "M56 32h1v1h-1zM54 35h1v1h-1zM54 36h1v1h-1zM52 37h3v1h-3zM50 38h3v1h-3zM48 39h3v1h-3zM46 40h3v1h-3zM44 41h3v1h-3z",
    },
  ],
  en: [
    {
      "#e6be46":
        "M55 1h1v1h-1z",
      "#121212":
        "M59 1h3v1h-3zM56 2h3v1h-3zM62 2h3v1h-3zM68 2h5v1h-5zM65 3h3v1h-3zM73 3h1v1h-1zM73 4h1v1h-1zM73 5h1v1h-1zM73 6h1v1h-1zM73 7h1v1h-1zM73 8h1v1h-1zM73 9h1v1h-1zM73 10h1v1h-1zM73 11h1v1h-1zM73 12h1v1h-1zM59 13h3v1h-3zM73 13h1v1h-1zM56 14h3v1h-3zM62 14h3v1h-3zM68 14h5v1h-5zM65 15h3v1h-3zM53 29h4v1h-4zM52 30h1v1h-1zM57 30h1v1h-1zM52 31h1v1h-1zM57 31h1v1h-1zM52 32h1v1h-1zM57 32h1v1h-1zM52 33h6v1h-6zM51 34h2v1h-2zM56 34h1v1h-1zM50 35h2v1h-2zM56 35h1v1h-1zM48 36h2v1h-2zM46 37h2v1h-2zM44 38h2v1h-2zM53 38h2v1h-2zM43 39h1v1h-1zM51 39h2v1h-2zM43 40h1v1h-1zM49 40h2v1h-2zM43 41h1v1h-1zM47 41h2v1h-2zM44 42h3v1h-3z",
      "#6e482d":
        "M55 2h1v1h-1zM55 3h1v1h-1zM55 4h1v1h-1zM55 5h1v1h-1zM55 6h1v1h-1zM55 7h1v1h-1zM55 8h1v1h-1zM55 9h1v1h-1zM55 10h1v1h-1zM55 11h1v1h-1zM55 12h1v1h-1zM55 13h1v1h-1zM55 14h1v1h-1zM55 15h1v1h-1zM55 16h1v1h-1zM55 17h1v1h-1zM55 18h1v1h-1zM55 19h1v1h-1zM55 20h1v1h-1zM55 21h1v1h-1zM55 22h1v1h-1zM55 23h1v1h-1zM55 24h1v1h-1zM55 25h1v1h-1zM55 26h1v1h-1zM55 27h1v1h-1zM55 28h1v1h-1zM55 34h1v1h-1zM55 35h1v1h-1zM55 36h1v1h-1zM55 37h1v1h-1zM55 38h1v1h-1z",
      "#233778":
        "M59 2h3v1h-3zM58 3h1v1h-1zM60 3h2v1h-2zM68 3h3v1h-3zM56 4h2v1h-2zM59 4h1v1h-1zM67 4h2v1h-2zM71 4h2v1h-2zM56 5h3v1h-3zM67 5h1v1h-1zM69 5h4v1h-4zM59 10h1v1h-1zM56 11h3v1h-3zM60 11h2v1h-2zM69 11h4v1h-4zM56 12h2v1h-2zM59 12h3v1h-3zM68 12h1v1h-1zM71 12h2v1h-2zM58 13h1v1h-1zM67 13h4v1h-4zM67 14h1v1h-1z",
      "#fffffa":
        "M56 3h2v1h-2zM59 3h1v1h-1zM62 3h1v1h-1zM71 3h2v1h-2zM58 4h1v1h-1zM60 4h3v1h-3zM66 4h1v1h-1zM69 4h2v1h-2zM59 5h4v1h-4zM66 5h1v1h-1zM68 5h1v1h-1zM56 6h3v1h-3zM62 6h1v1h-1zM66 6h7v1h-7zM66 7h2v1h-2zM59 9h3v1h-3zM56 10h3v1h-3zM60 10h3v1h-3zM68 10h5v1h-5zM59 11h1v1h-1zM62 11h1v1h-1zM66 11h3v1h-3zM58 12h1v1h-1zM62 12h1v1h-1zM66 12h2v1h-2zM69 12h2v1h-2zM56 13h2v1h-2zM62 13h1v1h-1zM66 13h1v1h-1zM71 13h2v1h-2zM66 14h1v1h-1z",
      "#c8313e":
        "M63 3h2v1h-2zM63 4h3v1h-3zM63 5h3v1h-3zM59 6h3v1h-3zM63 6h3v1h-3zM56 7h10v1h-10zM68 7h5v1h-5zM56 8h17v1h-17zM56 9h3v1h-3zM62 9h11v1h-11zM63 10h5v1h-5zM63 11h3v1h-3zM63 12h3v1h-3zM63 13h3v1h-3zM65 14h1v1h-1z",
      "#87bf48":
        "M53 30h1v1h-1zM55 30h2v1h-2zM53 31h4v1h-4zM53 32h3v1h-3zM53 34h2v1h-2zM52 35h2v1h-2zM50 36h4v1h-4zM48 37h4v1h-4zM46 38h4v1h-4zM44 39h4v1h-4zM44 40h2v1h-2z",
      "#acdd92":
        "M54 30h1v1h-1z",
      "#4b8b42":
        "M56 32h1v1h-1zM54 35h1v1h-1zM54 36h1v1h-1zM52 37h3v1h-3zM50 38h3v1h-3zM48 39h3v1h-3zM46 40h3v1h-3zM44 41h3v1h-3z",
    },
    {
      "#e6be46":
        "M55 1h1v1h-1z",
      "#121212":
        "M70 1h3v1h-3zM56 2h3v1h-3zM62 2h8v1h-8zM73 2h1v1h-1zM59 3h3v1h-3zM73 3h1v1h-1zM73 4h1v1h-1zM73 5h1v1h-1zM73 6h1v1h-1zM73 7h1v1h-1zM73 8h1v1h-1zM73 9h1v1h-1zM73 10h1v1h-1zM73 11h1v1h-1zM73 12h1v1h-1zM70 13h3v1h-3zM56 14h3v1h-3zM62 14h8v1h-8zM59 15h3v1h-3zM53 29h4v1h-4zM52 30h1v1h-1zM57 30h1v1h-1zM52 31h1v1h-1zM57 31h1v1h-1zM52 32h1v1h-1zM57 32h1v1h-1zM52 33h6v1h-6zM51 34h2v1h-2zM56 34h1v1h-1zM50 35h2v1h-2zM56 35h1v1h-1zM48 36h2v1h-2zM46 37h2v1h-2zM44 38h2v1h-2zM53 38h2v1h-2zM43 39h1v1h-1zM51 39h2v1h-2zM43 40h1v1h-1zM49 40h2v1h-2zM43 41h1v1h-1zM47 41h2v1h-2zM44 42h3v1h-3z",
      "#6e482d":
        "M55 2h1v1h-1zM55 3h1v1h-1zM55 4h1v1h-1zM55 5h1v1h-1zM55 6h1v1h-1zM55 7h1v1h-1zM55 8h1v1h-1zM55 9h1v1h-1zM55 10h1v1h-1zM55 11h1v1h-1zM55 12h1v1h-1zM55 13h1v1h-1zM55 14h1v1h-1zM55 15h1v1h-1zM55 16h1v1h-1zM55 17h1v1h-1zM55 18h1v1h-1zM55 19h1v1h-1zM55 20h1v1h-1zM55 21h1v1h-1zM55 22h1v1h-1zM55 23h1v1h-1zM55 24h1v1h-1zM55 25h1v1h-1zM55 26h1v1h-1zM55 27h1v1h-1zM55 28h1v1h-1zM55 34h1v1h-1zM55 35h1v1h-1zM55 36h1v1h-1zM55 37h1v1h-1zM55 38h1v1h-1z",
      "#233778":
        "M70 2h1v1h-1zM58 3h1v1h-1zM67 3h3v1h-3zM71 3h2v1h-2zM56 4h2v1h-2zM59 4h3v1h-3zM67 4h2v1h-2zM70 4h3v1h-3zM56 5h3v1h-3zM60 5h2v1h-2zM69 5h1v1h-1zM59 6h1v1h-1zM70 10h3v1h-3zM56 11h3v1h-3zM69 11h1v1h-1zM71 11h2v1h-2zM56 12h2v1h-2zM59 12h1v1h-1zM67 12h2v1h-2zM70 12h1v1h-1zM58 13h1v1h-1zM60 13h2v1h-2zM67 13h3v1h-3zM59 14h3v1h-3z",
      "#fffffa":
        "M71 2h2v1h-2zM56 3h2v1h-2zM62 3h1v1h-1zM66 3h1v1h-1zM70 3h1v1h-1zM58 4h1v1h-1zM62 4h1v1h-1zM66 4h1v1h-1zM69 4h1v1h-1zM59 5h1v1h-1zM62 5h1v1h-1zM66 5h3v1h-3zM70 5h3v1h-3zM56 6h3v1h-3zM60 6h3v1h-3zM66 6h4v1h-4zM59 7h3v1h-3zM70 9h3v1h-3zM56 10h3v1h-3zM62 10h1v1h-1zM66 10h4v1h-4zM59 11h4v1h-4zM66 11h3v1h-3zM70 11h1v1h-1zM58 12h1v1h-1zM60 12h3v1h-3zM66 12h1v1h-1zM69 12h1v1h-1zM71 12h2v1h-2zM56 13h2v1h-2zM59 13h1v1h-1zM62 13h1v1h-1zM66 13h1v1h-1z",
      "#c8313e":
        "M63 3h3v1h-3zM63 4h3v1h-3zM63 5h3v1h-3zM63 6h3v1h-3zM70 6h3v1h-3zM56 7h3v1h-3zM62 7h11v1h-11zM56 8h17v1h-17zM56 9h14v1h-14zM59 10h3v1h-3zM63 10h3v1h-3zM63 11h3v1h-3zM63 12h3v1h-3zM63 13h3v1h-3z",
      "#87bf48":
        "M53 30h1v1h-1zM55 30h2v1h-2zM53 31h4v1h-4zM53 32h3v1h-3zM53 34h2v1h-2zM52 35h2v1h-2zM50 36h4v1h-4zM48 37h4v1h-4zM46 38h4v1h-4zM44 39h4v1h-4zM44 40h2v1h-2z",
      "#acdd92":
        "M54 30h1v1h-1z",
      "#4b8b42":
        "M56 32h1v1h-1zM54 35h1v1h-1zM54 36h1v1h-1zM52 37h3v1h-3zM50 38h3v1h-3zM48 39h3v1h-3zM46 40h3v1h-3zM44 41h3v1h-3z",
    },
  ],
};
