import { HadithBook } from "@/modules/hadith/interfaces/hadith.interfaces";
import { z } from "zod";

export const extractHadithActionSchema = z.object({
  hadithEnglish: z.string().optional().nullable(),
  hadithUrdu: z.string().optional().nullable(),
  hadithArabic: z.string().optional().nullable(),
  hadithNumber: z.number().optional().nullable(),
  book: z.enum(HadithBook).optional().nullable(),
  chapter: z.number().optional().nullable(),
  status: z.string().optional().nullable(),
  paginate: z.number().optional().nullable(),
});

export type ExtractHadithActionOutput = z.infer<
  typeof extractHadithActionSchema
>;
