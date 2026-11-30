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
  'SD': { commits: 806, prs: 252 },
  'TaskRankr': { commits: 712, prs: 635 },
  'arduino-totem': { commits: 36, prs: 6 },
  'badgesmith': { commits: 30, prs: 30 },
  'bike-ride-mapper': { commits: 92, prs: 42 },
  'detect-deploy': { commits: 18, prs: 23 },
  'glob-sort': { commits: 27, prs: 25, downloads: 1115 },
  'lighthouse-audit-utils': { commits: 26, prs: 28, downloads: 4350 },
  'lint-package-json': { commits: 7, prs: 3 },
  'mik-automator': { commits: 21, prs: 17, downloads: 1228 },
  'persistent-logger': { commits: 20, prs: 19, downloads: 878 },
  'pr-diff-line-count': { commits: 31, prs: 35 },
  'react-component-test-suite': { commits: 23, prs: 23, downloads: 816 },
  'react-toolkit': { commits: 44, prs: 42, downloads: 3947 },
  'serato-tools': { commits: 514, prs: 244, downloads: 77502 },
  'serato-usb-export': { commits: 17, prs: 15, downloads: 5905 },
  'specialingredientbass.com': { commits: 102, prs: 61 },
  'tsx-to-pdf': { commits: 41, prs: 47, downloads: 2569 },
  'womanhoodofwubz.com': { commits: 56, prs: 49 },
}
