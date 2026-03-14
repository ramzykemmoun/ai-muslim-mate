export interface QuranSearchParams {
  edition?: string[] | string;
  offset?: number;
  limit?: number;
}

export enum QuranFormat {
  AUDIO = "audio",
  TEXT = "text",
}

export enum QuranType {
  TRANSLATION = "translation",
  VERSE_BY_VERSE = "versebyverse",
}
