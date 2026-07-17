import dayjs from 'dayjs'
import 'dayjs/locale/id'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)
dayjs.locale('id')

/** Today's date as ISO string YYYY-MM-DD */
export function today(): string {
  return dayjs().format('YYYY-MM-DD')
}

/** Format ISO date to display string e.g. "Senin, 17 Juli 2026" */
export function formatDateLong(date: string): string {
  return dayjs(date).locale('id').format('dddd, D MMMM YYYY')
}

/** Format ISO date to short e.g. "17 Jul 2026" */
export function formatDateShort(date: string): string {
  return dayjs(date).locale('id').format('D MMM YYYY')
}

/** Day name in Indonesian e.g. "Senin" */
export function getDayName(date: string): string {
  return dayjs(date).locale('id').format('dddd')
}

/** Format ISO date to YYYY-MM-DD */
export function toISODate(date: dayjs.Dayjs | Date | string): string {
  return dayjs(date).format('YYYY-MM-DD')
}

/** Start of week (Monday) */
export function startOfWeek(): string {
  return dayjs().startOf('week').format('YYYY-MM-DD')
}

/** Start of month */
export function startOfMonth(): string {
  return dayjs().startOf('month').format('YYYY-MM-DD')
}
