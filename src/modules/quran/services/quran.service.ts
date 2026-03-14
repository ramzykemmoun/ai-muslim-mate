import axios from "axios";
import {
  QuranFormat,
  QuranSearchParams,
  QuranType,
} from "../interfaces/quran.interfaces";
import { buildQuranSearchParams } from "../utils/quran-params.utils";

export const quran = {
  getEditions: async (
    language?: string,
    type?: QuranType,
    format?: QuranFormat,
  ) => {
    const response = await axios.get("https://api.alquran.cloud/v1/edition", {
      params: { language, type, format },
    });
    return response.data;
  },

  getCompleteEdition: async (edition?: string) => {
    const response = await axios.get(
      `https://api.alquran.cloud/v1/quran/${edition ?? ""}`,
    );
    return response.data;
  },

  getByJuz: async (juz: number, params?: QuranSearchParams) => {
    const { edition, offset, limit } = buildQuranSearchParams(params);
    const response = await axios.get(
      `https://api.alquran.cloud/v1/juz/${juz}/${edition}`,
      {
        params: { offset, limit },
      },
    );
    return response.data;
  },

  getBySurah: async (surah: number, params?: QuranSearchParams) => {
    const { edition, offset, limit } = buildQuranSearchParams(params);

    const response = await axios.get(
      `https://api.alquran.cloud/v1/surah/${surah}/${edition}`,
      {
        params: { offset, limit },
      },
    );
    return response.data;
  },
  getByAyah: async (ayah: number, params?: QuranSearchParams) => {
    const { edition } = buildQuranSearchParams(params);
    const response = await axios.get(
      `https://api.alquran.cloud/v1/ayah/${ayah}/${edition}`,
    );
    return response.data;
  },

  search: async (query: string, surah?: number, params?: QuranSearchParams) => {
    const { edition } = buildQuranSearchParams(params);
    const response = await axios.get(
      `https://api.alquran.cloud/v1/search/${query}/${surah ?? "all"}/${edition}`,
    );
    return response.data;
  },
};
