import { z } from "zod";

export const tafseerActionSchema = z.object({
  action: z.literal("getTafseer"),
  surah: z.number().min(1).max(114),
  ayah: z.number().min(1),
  tafseerId: z.number().min(1).optional().nullable(),
});

export type TafseerActionOutput = z.infer<typeof tafseerActionSchema>;
