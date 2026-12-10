/** A run of `count` non-breaking spaces; `build.ts` writes each back out as `&nbsp;`. */
export const nbsp = (count: number) => '\u00a0'.repeat(count)
