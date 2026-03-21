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
