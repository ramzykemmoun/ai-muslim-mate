import {
  addDays,
  nextMonday,
  nextTuesday,
  nextWednesday,
  nextThursday,
  nextFriday,
  nextSaturday,
  nextSunday,
  format,
  startOfToday,
} from "date-fns";

export const parseDateDescription = (description?: string): string => {
  if (!description) return format(startOfToday(), "yyyy-MM-dd");

  const desc = description.toLowerCase().trim();
  const today = startOfToday();

  if (desc === "today" || desc === "now") return format(today, "yyyy-MM-dd");
  if (desc === "tomorrow") return format(addDays(today, 1), "yyyy-MM-dd");
  if (desc === "after tomorrow") return format(addDays(today, 2), "yyyy-MM-dd");
  if (desc === "yesterday") return format(addDays(today, -1), "yyyy-MM-dd");

  const dayMap: Record<string, (date: Date) => Date> = {
    monday: nextMonday,
    tuesday: nextTuesday,
    wednesday: nextWednesday,
    thursday: nextThursday,
    friday: nextFriday,
    saturday: nextSaturday,
    sunday: nextSunday,
  };

  for (const day in dayMap) {
    if (desc.includes(day)) {
      return format(dayMap[day](today), "yyyy-MM-dd");
    }
  }

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  return dateRegex.test(desc) ? desc : format(today, "yyyy-MM-dd");
};
