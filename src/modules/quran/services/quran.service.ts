import axios from "axios";
import {
  QuranFormat,
  QuranSearchParams,
  QuranType,
} from "../interfaces/quran.interfaces";
import { buildQuranSearchParams, getUrl } from "../utils/quran-params.utils";

export const quran = {
  async getEditions(
    language?: string | null,
    type?: QuranType | null,
    format?: QuranFormat | null,
  ) {
    const response = await axios.get(getUrl("edition"), {
      params: { language, type, format },
    });
    return response.data;
  },

  async getFallbackEdition(language?: string | null) {
    const editions = await this.getEditions(language);
    return editions?.data?.[0]?.identifier;
  },

  async getCompleteEdition(edition?: string | null) {
    const response = await axios.get(getUrl("quran", edition));
    return response.data;
  },

  async getByJuz(juz: number, params?: QuranSearchParams) {
    const { edition, offset, limit } = buildQuranSearchParams(params);
    const response = await axios.get(getUrl("juz", juz, edition), {
      params: { offset, limit },
    });
    return response.data;
  },

  async getBySurah(surah: number, params?: QuranSearchParams) {
    const { edition, offset, limit } = buildQuranSearchParams(params);

    const response = await axios.get(getUrl("surah", surah, edition), {
      params: { offset, limit },
    });
    return response.data;
  },

  async getByAyah(ayah: number, params?: QuranSearchParams) {
    const { edition } = buildQuranSearchParams(params);
    const response = await axios.get(getUrl("ayah", ayah, edition));
    return response.data;
  },

  async search(
    query: string,
    surah?: number | null,
    params?: QuranSearchParams,
  ) {
    const { edition } = buildQuranSearchParams(params);
    const response = await axios.get(
      getUrl("search", query, surah ?? "all", edition),
    );
    return response.data;
  },

  async getMetadata() {
    const response = await axios.get("https://api.alquran.cloud/v1/meta");
    return response.data;
  },
};
