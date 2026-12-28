import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calendarToday,monthDays,shiftMonth,unfinished,sortScheduled,scheduleLabel,type Task} from './calendar.ts';

test('Monday-first grid crosses a month boundary', () => {
  const grid = monthDays('2024-02');
  assert.equal(grid.length,42);
  assert.equal(grid[0],'2024-01-29');
  assert.ok(grid.includes('2024-02-29'));
  assert.equal(new Set(grid).size,42);
});
test('month and timezone rollover', () => {
  assert.equal(shiftMonth('2025-01',-1),'2024-12');
  assert.equal(calendarToday(new Date('2025-05-31T23:00:00-04:00')), '2025-06-01');
  assert.equal(shiftMonth('2023-12',14),'2025-02');
});
test('reject invalid month or fractional shift', () => {
  assert.throws(()=>monthDays('2024-13'), RangeError);
  assert.throws(()=>shiftMonth('2024-12',.5), TypeError);
});
test('task ordering is stable and leaves caller data untouched', () => {
  const t: Task = {id:'a',status:'todo',scheduledDate:'2024-06-13',scheduledTime:'10:00'};
  const rows: Task[] = [t,{...t,id:'b',scheduledTime:null},{...t,id:'c',status:'done'}];
  assert.deepEqual(sortScheduled(rows.filter(unfinished)).map(x=>x.id),['b','a']);
  assert.equal(rows[0].id,'a');
  assert.match(scheduleLabel(t),/10:00/);
  assert.equal(scheduleLabel({...t,scheduledDate:null}), 'Unscheduled');
});
