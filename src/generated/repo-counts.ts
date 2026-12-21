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
  'SD': { commits: 824, prs: 265 },
  'TaskRankr': { commits: 787, prs: 751 },
  'arduino-totem': { commits: 44, prs: 16 },
  'badgesmith': { commits: 37, prs: 38 },
  'bike-ride-mapper': { commits: 96, prs: 49 },
  'bvandercar.dev': { commits: 91, prs: 93 },
  'detect-deploy': { commits: 20, prs: 25 },
  'glob-sort': { commits: 29, prs: 27, downloads: 1219 },
  'lighthouse-audit-utils': { commits: 33, prs: 35, downloads: 5506 },
  'lint-package-json': { commits: 7, prs: 3 },
  'mik-automator': { commits: 23, prs: 23, downloads: 1549 },
  'persistent-logger': { commits: 21, prs: 20, downloads: 1034 },
  'pr-diff-line-count': { commits: 33, prs: 37 },
  'radix-rte': { commits: 24, prs: 23, downloads: 2458 },
  'react-component-test-suite': { commits: 24, prs: 24, downloads: 919 },
  'react-toolkit': { commits: 55, prs: 54, downloads: 6032 },
  'serato-tools': { commits: 571, prs: 318, downloads: 87684 },
  'serato-usb-export': { commits: 20, prs: 19, downloads: 6827 },
  'specialingredientbass.com': { commits: 101, prs: 63 },
  'tsx-to-pdf': { commits: 42, prs: 48, downloads: 3042 },
  'womanhoodofwubz.com': { commits: 57, prs: 52 },
}
