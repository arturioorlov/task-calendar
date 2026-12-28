# Task calendar

A standalone extraction of TypeScript date helpers from a task board. Use it to build a six-week, Monday-first grid, shift months and order active tasks without mutating the input.

Run `node --test calendar.test.ts` with Node.js 24. The fixtures cover leap day, UTC rollover, invalid months and task ordering.

The public edition uses UTC, English labels, a minimal Task type and extra month validation. Pass normalized dates in YYYY-MM-DD format and zero-padded 24-hour times. Pass only dated tasks to `sortScheduled`. Missing times sort as midnight. The module does not implement recurrence, scheduling or persistence.
