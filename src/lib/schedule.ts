/** Today's date in Cairo as YYYY-MM-DD (en-CA formats that way). */
export function cairoToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(now)
}

/** An article whose date is still ahead is scheduled: hidden on the site until that day. */
export const isScheduled = (date: string | undefined, today: string = cairoToday()) => !!date && date > today
