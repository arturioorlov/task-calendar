export type Task = {
  id: string;
  status: 'todo' | 'in_progress' | 'done' | 'cancelled';
  scheduledDate: string | null;
  scheduledTime?: string | null;
};
function checkMonth(month: string) {
  if (!/^[1-9][0-9]{3}-(0[1-9]|1[0-2])$/.test(month)) throw new RangeError('Expected YYYY-MM');
}
export function calendarToday(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
export function calendarDateLabel(date: string, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) {
  return new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}
export function monthDays(month: string) {
  checkMonth(month);
  const first = new Date(`${month}-01T12:00:00Z`);
  const offset = (first.getUTCDay() + 6) % 7;
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(first); date.setUTCDate(index - offset + 1);
    return date.toISOString().slice(0, 10);
  });
}
export function shiftMonth(month: string, delta: number) {
  checkMonth(month);
  if (!Number.isInteger(delta)) throw new TypeError("Expected whole months");
  const date = new Date(`${month}-01T12:00:00Z`); date.setUTCMonth(date.getUTCMonth() + delta);
  return date.toISOString().slice(0, 7);
}
export function scheduleLabel(task: Pick<Task, 'scheduledDate' | 'scheduledTime'>) {
  return task.scheduledDate ? `${calendarDateLabel(task.scheduledDate)}${task.scheduledTime ? ` · ${task.scheduledTime}` : ''}` : 'Unscheduled';
}
export const unfinished = (task: Task) => !['done', 'cancelled'].includes(task.status);
export function sortScheduled(tasks: Task[]) {
  return [...tasks].sort((a, b) => `${a.scheduledDate}${a.scheduledTime || '00:00'}`.localeCompare(`${b.scheduledDate}${b.scheduledTime || '00:00'}`));
}
