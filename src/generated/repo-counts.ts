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
  'SD': { commits: 825, prs: 267 },
  'TaskRankr': { commits: 813, prs: 780 },
  'arduino-totem': { commits: 45, prs: 17 },
  'badgesmith': { commits: 37, prs: 38 },
  'bike-ride-mapper': { commits: 96, prs: 50 },
  'bvandercar.dev': { commits: 91, prs: 93 },
  'detect-deploy': { commits: 20, prs: 25 },
  'glob-sort': { commits: 29, prs: 27, downloads: 1232 },
  'lighthouse-audit-utils': { commits: 33, prs: 35, downloads: 5757 },
  'lint-package-json': { commits: 7, prs: 3 },
  'mik-automator': { commits: 23, prs: 24, downloads: 1619 },
  'persistent-logger': { commits: 21, prs: 20, downloads: 1089 },
  'pr-diff-line-count': { commits: 33, prs: 37 },
  'radix-rte': { commits: 24, prs: 23, downloads: 2556 },
  'react-component-test-suite': { commits: 24, prs: 24, downloads: 937 },
  'react-toolkit': { commits: 58, prs: 57, downloads: 6634 },
  'serato-tools': { commits: 571, prs: 318, downloads: 88841 },
  'serato-usb-export': { commits: 20, prs: 20, downloads: 6917 },
  'specialingredientbass.com': { commits: 101, prs: 64 },
  'tsx-to-pdf': { commits: 42, prs: 48, downloads: 3108 },
  'womanhoodofwubz.com': { commits: 57, prs: 53 },
}
