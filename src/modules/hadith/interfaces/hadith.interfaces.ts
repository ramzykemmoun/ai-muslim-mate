export interface HadithResponse {
  status: number;
  message: string;
  hadiths: {
    current_page: number;
    data: Hadith[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: HadithLink[];
    next_page_url: string;
    path: string;
    per_page: number;
    prev_page_url: null;
    to: number;
    total: number;
  };
}

export interface HadithLink {
  url: string | null;
  label: string;
  active: boolean;
}
export interface Hadith {
  id: number;
  hadithNumber: string;
  englishNarrator: string;
  hadithEnglish: string;
  hadithUrdu: string;
  urduNarrator: string;
  hadithArabic: string;
  headingArabic: string;
  headingUrdu: string;
  headingEnglish: string;
  chapterId: string;
  bookSlug: string;
  volume: string;
  status: string;
  book: {
    id: number;
    bookName: string;
    writerName: string;
    aboutWriter: string | null;
    writerDeath: string;
    bookSlug: string;
  };
  chapter: {
    id: number;
    chapterNumber: string;
    chapterEnglish: string;
    chapterUrdu: string;
    chapterArabic: string;
    bookSlug: string;
  };
}

export interface HadithSearchParams {
  hadithEnglish?: string | null;
  hadithUrdu?: string | null;
  hadithArabic?: string | null;
  hadithNumber?: number | null;
  book?: HadithBook | null;
  chapter?: number | null;
  status?: string | null;
  paginate?: number | null;
}

export enum HadithBook {
  SahihBukhari = "sahih-bukhari",
  SahihMuslim = "sahih-muslim",
  JamiAlTirmidhi = "al-tirmidhi",
  SunanAbuDawood = "abu-dawood",
  SunanIbnEMajah = "ibn-e-majah",
  SunanAnNasai = "sunan-nasai",
  MishkatAlMasabih = "mishkat",
  MusnadAhmad = "musnad-ahmad",
  AlSilsilaSahiha = "al-silsila-sahiha",
}

export enum HadithAction {
  GET_BY_BOOK = "get_by_book",
  GET_BY_CHAPTER = "get_by_chapter",
  GET_BY_HADITH_NUMBER = "get_by_hadith_number",
  SEARCH = "search",
  GET_METADATA = "get_metadata",
  GET_COMPLETE = "get_complete",
}
