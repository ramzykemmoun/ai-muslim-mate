import { QuranSearchParams } from "../interfaces/quran.interfaces";

const BASE_URL = "https://api.alquran.cloud/v1";

export const buildQuranSearchParams = (params?: QuranSearchParams) => {
  const { edition, offset, limit } = params ?? {};
  return {
    edition: (Array.isArray(edition) ? edition.join(",") : edition) ?? "",
    offset: offset ?? undefined,
    limit: limit ?? undefined,
  };
};

export const getUrl = (...segments: (string | number | undefined | null)[]) => {
  return [BASE_URL, ...segments].filter(Boolean).join("/");
};
