import {
  endOfMonth,
  format,
  getDay,
  getDaysInMonth,
  parse,
  startOfMonth,
} from 'date-fns';

import type { DateString } from '@/types';

export const DATE_FORMAT = 'yyyy-MM-dd';

export const toDateString = (d: Date): DateString => format(d, DATE_FORMAT);

export const fromDateString = (s: DateString): Date =>
  parse(s, DATE_FORMAT, new Date());

export const todayString = (): DateString => toDateString(new Date());

export const formatDisplayDate = (d: Date) => format(d, 'yyyy.MM.dd EEE');

export const formatStartDate = (d: Date) => format(d, 'yyyy.MM.dd');

export type MonthCell = {
  day: number;
  date: Date | null;
  dateString: DateString | null;
  inMonth: boolean;
};

export const buildMonthGrid = (year: number, month: number): MonthCell[] => {
  const first = startOfMonth(new Date(year, month, 1));
  const last = endOfMonth(first);
  const daysInMonth = getDaysInMonth(first);
  const startDow = getDay(first);
  const cells: MonthCell[] = [];
  for (let i = 0; i < startDow; i++) {
    cells.push({ day: 0, date: null, dateString: null, inMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    cells.push({
      day: d,
      date,
      dateString: toDateString(date),
      inMonth: true,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: 0, date: null, dateString: null, inMonth: false });
  }
  void last;
  return cells;
};

export const monthLabel = (year: number, month: number) =>
  format(new Date(year, month, 1), 'MMMM');
