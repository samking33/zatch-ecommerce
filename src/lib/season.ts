/** Christmas on Zatch runs from 1 December to 1 January, India time, and switches itself off. */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000);
  const month = ist.getUTCMonth();
  return month === 11 || (month === 0 && ist.getUTCDate() <= 1);
}
