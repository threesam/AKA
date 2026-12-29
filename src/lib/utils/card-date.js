const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// These labels have a fixed English format. Use the reader's local calendar
// without initializing the locale formatter during slider hydration.
export function cardDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return date.toString();
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}
