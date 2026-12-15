// GENERATED FILE — do not edit directly. Run `pnpm gen:counts`.

type RepoCounts = {
  commits: number
  prs: number
  /** All-time npm or PyPI downloads, for a project published to either */
  downloads?: number
}

/**
 * Each project repo's total commits and merged pull requests, and its npm or
 * PyPI package's all-time downloads where it has one, refreshed weekly.
 *
 * Typed as possibly absent because a lookup can miss: a repo `pnpm gen:counts`
 * has never read — a private one before its token is configured — has no entry.
 */
export const REPO_COUNTS: Record<string, RepoCounts | undefined> = {
  'SD': { commits: 823, prs: 264 },
  'TaskRankr': { commits: 759, prs: 711 },
  'arduino-totem': { commits: 44, prs: 16 },
  'badgesmith': { commits: 37, prs: 38 },
  'bike-ride-mapper': { commits: 96, prs: 48 },
  'bvandercar.dev': { commits: 91, prs: 92 },
  'detect-deploy': { commits: 20, prs: 25 },
  'glob-sort': { commits: 29, prs: 27, downloads: 1177 },
  'lighthouse-audit-utils': { commits: 29, prs: 31, downloads: 4899 },
  'lint-package-json': { commits: 7, prs: 3 },
  'mik-automator': { commits: 23, prs: 23, downloads: 1487 },
  'persistent-logger': { commits: 21, prs: 20, downloads: 959 },
  'pr-diff-line-count': { commits: 33, prs: 37 },
  'radix-rte': { commits: 23, prs: 22, downloads: 2083 },
  'react-component-test-suite': { commits: 24, prs: 24, downloads: 874 },
  'react-toolkit': { commits: 51, prs: 49, downloads: 5285 },
  'serato-tools': { commits: 570, prs: 317, downloads: 86317 },
  'serato-usb-export': { commits: 20, prs: 19, downloads: 6631 },
  'specialingredientbass.com': { commits: 102, prs: 62 },
  'tsx-to-pdf': { commits: 42, prs: 48, downloads: 2909 },
  'womanhoodofwubz.com': { commits: 57, prs: 51 },
}
