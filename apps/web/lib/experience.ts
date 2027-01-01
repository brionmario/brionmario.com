/** July 2019, the first full-time engineering job. Months count from zero. */
const STARTED = { year: 2019, month: 6 }

/** Whole years in the job so far, e.g. 7. It goes up every July. */
export function yearsOfExperience(now = new Date()): number {
  const months =
    (now.getUTCFullYear() - STARTED.year) * 12 +
    (now.getUTCMonth() - STARTED.month)
  return Math.floor(months / 12)
}
