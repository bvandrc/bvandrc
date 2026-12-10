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
  'TaskRankr': { commits: 739, prs: 672 },
  'arduino-totem': { commits: 36, prs: 7 },
  'badgesmith': { commits: 30, prs: 30 },
  'bike-ride-mapper': { commits: 94, prs: 45 },
  'detect-deploy': { commits: 18, prs: 23 },
  'glob-sort': { commits: 27, prs: 25, downloads: 1149 },
  'lighthouse-audit-utils': { commits: 27, prs: 29, downloads: 4724 },
  'lint-package-json': { commits: 7, prs: 3 },
  'mik-automator': { commits: 23, prs: 22, downloads: 1424 },
  'persistent-logger': { commits: 20, prs: 19, downloads: 911 },
  'pr-diff-line-count': { commits: 31, prs: 35 },
  'radix-rte': { commits: 15, prs: 14, downloads: 598 },
  'react-component-test-suite': { commits: 23, prs: 23, downloads: 858 },
  'react-toolkit': { commits: 47, prs: 45, downloads: 4067 },
  'serato-tools': { commits: 570, prs: 317, downloads: 83443 },
  'serato-usb-export': { commits: 19, prs: 18, downloads: 6432 },
  'specialingredientbass.com': { commits: 102, prs: 62 },
  'tsx-to-pdf': { commits: 41, prs: 47, downloads: 2849 },
  'womanhoodofwubz.com': { commits: 56, prs: 50 },
}
