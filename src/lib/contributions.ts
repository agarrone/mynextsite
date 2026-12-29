export type Contributions = {
  total: number;
  /** Activity of each day of the past year, from 0 to 4, oldest first. */
  levels: number[];
};

const ONE_DAY = 60 * 60 * 24;

/**
 * Contributions shown on a public GitHub profile, read again once a day.
 * Returns null when GitHub does not answer or changes its page.
 */
export async function getContributions(
  user: string,
): Promise<Contributions | null> {
  try {
    const response = await fetch(
      `https://github.com/users/${user}/contributions`,
      { next: { revalidate: ONE_DAY }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;
    const html = await response.text();

    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
    const days = [
      ...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"/g),
    ];
    if (!total || days.length === 0) return null;

    return {
      total: Number(total[1].replaceAll(",", "")),
      // The page lists all Sundays, then all Mondays, and so on.
      levels: days
        .sort(([, a], [, b]) => a.localeCompare(b))
        .map(([, , level]) => Number(level)),
    };
  } catch {
    return null;
  }
}
