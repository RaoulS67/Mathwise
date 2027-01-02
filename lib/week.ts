const SYDNEY = "Australia/Sydney";

export function todayInSydney() {
  return new Date().toLocaleDateString("en-CA", { timeZone: SYDNEY });
}

export function addDays(dateStr: string, days: number) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

export function mondayOf(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekday = date.getUTCDay();
  const offset = weekday === 0 ? -6 : 1 - weekday;
  return addDays(dateStr, offset);
}

export function weekDates(monday: string) {
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

export function weekdayOf(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function weeklyDates(start: string, until: string) {
  const dates: string[] = [];
  let current = start;
  while (current <= until) {
    dates.push(current);
    current = addDays(current, 7);
  }
  return dates;
}

export function formatDayLabel(dateStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatWeekRange(monday: string) {
  const sunday = addDays(monday, 6);
  return `${formatDayLabel(monday)} – ${formatDayLabel(sunday)}`;
}

export function formatTime(value: string) {
  return value.slice(0, 5);
}

export const CALENDAR_HOURS = Array.from({ length: 14 }, (_, index) => index + 8);
