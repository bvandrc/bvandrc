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
  'TaskRankr': { commits: 747, prs: 686 },
  'arduino-totem': { commits: 36, prs: 7 },
  'badgesmith': { commits: 36, prs: 37 },
  'bike-ride-mapper': { commits: 94, prs: 45 },
  'bvandercar.dev': { commits: 90, prs: 91 },
  'detect-deploy': { commits: 19, prs: 24 },
  'glob-sort': { commits: 28, prs: 26, downloads: 1149 },
  'lighthouse-audit-utils': { commits: 27, prs: 29, downloads: 4796 },
  'lint-package-json': { commits: 7, prs: 3 },
  'mik-automator': { commits: 23, prs: 22, downloads: 1424 },
  'persistent-logger': { commits: 21, prs: 20, downloads: 923 },
  'pr-diff-line-count': { commits: 31, prs: 35 },
  'radix-rte': { commits: 23, prs: 22, downloads: 1078 },
  'react-component-test-suite': { commits: 24, prs: 24, downloads: 859 },
  'react-toolkit': { commits: 50, prs: 48, downloads: 4379 },
  'serato-tools': { commits: 570, prs: 317, downloads: 83443 },
  'serato-usb-export': { commits: 19, prs: 18, downloads: 6432 },
  'specialingredientbass.com': { commits: 102, prs: 62 },
  'tsx-to-pdf': { commits: 42, prs: 48, downloads: 2857 },
  'womanhoodofwubz.com': { commits: 56, prs: 50 },
}
