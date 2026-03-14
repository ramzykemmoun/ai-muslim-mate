import { QuranSearchParams } from "../interfaces/quran.interfaces";

export const buildQuranSearchParams = (params?: QuranSearchParams) => {
  const { edition, offset, limit } = params ?? {};
  return {
    edition: (Array.isArray(edition) ? edition.join(",") : edition) ?? "",
    offset: offset ?? undefined,
    limit: limit ?? undefined,
  };
};
