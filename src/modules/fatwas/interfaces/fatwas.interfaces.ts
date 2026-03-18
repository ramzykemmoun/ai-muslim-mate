export interface FatwaSearch {
  title: string;
  link: string;
  description: string;
}

export interface FatwaSearchResults {
  data: FatwaSearch[];
  currentPage: number;
  totalPages: number;
  total: number;
}
