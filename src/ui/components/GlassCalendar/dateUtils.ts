const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

export const toDateKey = (date: Date) => {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const toDate = (key: string) => {
  const [, year, month, day] = DATE_PATTERN.exec(key) ?? [];
  return new Date(Number(year), Number(month) - 1, Number(day));
};

export const isDateKey = (key?: string): key is string =>
  Boolean(key && DATE_PATTERN.test(key) && toDateKey(toDate(key)) === key);

export const getToday = () => toDateKey(new Date());

export const addDays = (key: string, amount: number) => {
  const date = toDate(key);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
};

export const addMonths = (key: string, amount: number) => {
  const date = toDate(key);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + amount);
  const lastDay = new Date(
    date.getFullYear(),
    date.getMonth() + 1,
    0,
  ).getDate();
  date.setDate(Math.min(day, lastDay));
  return toDateKey(date);
};

export const startOfMonth = (key: string) => `${key.slice(0, 7)}-01`;

export const endOfMonth = (key: string) =>
  addDays(addMonths(startOfMonth(key), 1), -1);

export const isSameMonth = (first: string, second: string) =>
  first.slice(0, 7) === second.slice(0, 7);

export const countDays = (from: string, to: string) => {
  const start = toDate(from);
  const end = toDate(to);
  const startTime = Date.UTC(
    start.getFullYear(),
    start.getMonth(),
    start.getDate(),
  );
  const endTime = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((endTime - startTime) / DAY_MS) + 1;
};

export const getWeekdayOffset = (key: string, weekStartsOn: number) =>
  (toDate(key).getDay() - weekStartsOn + 7) % 7;

export const getWeeks = (month: string, weekStartsOn: number) => {
  const first = startOfMonth(month);
  const total = toDate(endOfMonth(month)).getDate();
  const cells: (string | null)[] = [
    ...Array<null>(getWeekdayOffset(first, weekStartsOn)).fill(null),
    ...Array.from({ length: total }, (_, index) => addDays(first, index)),
  ];
  while (cells.length % 7) cells.push(null);

  return Array.from({ length: cells.length / 7 }, (_, index) =>
    cells.slice(index * 7, index * 7 + 7),
  );
};

export const getLocaleWeekStart = (locale?: string) => {
  try {
    const name = locale ?? new Intl.DateTimeFormat().resolvedOptions().locale;
    const info = new Intl.Locale(name) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const firstDay = (info.getWeekInfo?.() ?? info.weekInfo)?.firstDay ?? 7;
    return firstDay % 7;
  } catch {
    return 0;
  }
};
