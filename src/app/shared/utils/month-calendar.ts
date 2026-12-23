import { readZonedParts } from './wedding-datetime';

export interface MonthCalendarCell {
  day: number | null;
  isEventDay: boolean;
}

const DAYS_IN_WEEK = 7;
const NOON_OFFSET = 'T12:00:00-05:00';

const WEEKDAY_TO_SUNDAY_INDEX: Record<string, number> = {
  domingo: 0,
  lunes: 1,
  martes: 2,
  miércoles: 3,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
  sábado: 6,
  sabado: 6,
};

export function buildMonthWeeks(iso: string): MonthCalendarCell[][] {
  const event = readZonedParts(iso);
  const leadingEmptyDays = sundayIndex(event.year, event.month, 1);
  const monthLength = daysInMonth(event.year, event.month);
  const cells: MonthCalendarCell[] = [];

  for (let index = 0; index < leadingEmptyDays; index += 1) {
    cells.push({ day: null, isEventDay: false });
  }

  for (let day = 1; day <= monthLength; day += 1) {
    cells.push({ day, isEventDay: day === event.day });
  }

  while (cells.length % DAYS_IN_WEEK !== 0) {
    cells.push({ day: null, isEventDay: false });
  }

  const weeks: MonthCalendarCell[][] = [];
  for (let index = 0; index < cells.length; index += DAYS_IN_WEEK) {
    weeks.push(cells.slice(index, index + DAYS_IN_WEEK));
  }

  return weeks;
}

function sundayIndex(year: number, month: number, day: number): number {
  const weekday = readZonedParts(noonIso(year, month, day)).weekday.toLocaleLowerCase('es-CO');
  const index = WEEKDAY_TO_SUNDAY_INDEX[weekday];
  if (index === undefined) {
    throw new Error(`Unknown weekday: ${weekday}`);
  }
  return index;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function noonIso(year: number, month: number, day: number): string {
  return `${year}-${pad(month)}-${pad(day)}${NOON_OFFSET}`;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
