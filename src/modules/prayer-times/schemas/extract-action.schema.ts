import { z } from "zod";

export const prayerTimesActionSchema = z.object({
  action: z.enum(["getPrayerTimes", "getTimings"]),
  city: z.string(),
  country: z.string().optional().nullable(),
  date: z.string().optional().nullable(), // yyyy-mm-dd or relative (today, tomorrow)
  timezone: z.string().optional().nullable(),
});

export type PrayerTimesActionOutput = z.infer<typeof prayerTimesActionSchema>;
