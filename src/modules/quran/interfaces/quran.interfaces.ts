export interface QuranSearchParams {
  edition?: string[] | string | null;
  offset?: number | null;
  limit?: number | null;
}

export enum QuranFormat {
  AUDIO = "audio",
  TEXT = "text",
}

export enum QuranType {
  TRANSLATION = "translation",
  VERSE_BY_VERSE = "versebyverse",
}

export enum QuranAction {
  GET_BY_JUZ = "get_by_juz",
  GET_BY_SURAH = "get_by_surah",
  GET_BY_AYAH = "get_by_ayah",
  SEARCH = "search",
  GET_METADATA = "get_metadata",
  GET_EDITIONS = "get_editions",
  GET_COMPLETE = "get_complete",
}
