// "2026-02-17" parsed by `new Date()` is treated as UTC midnight, which renders
// as the previous day in any timezone behind UTC. Building the Date from parts
// keeps it at local midnight so dates display and compare the way they read.
export function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}
