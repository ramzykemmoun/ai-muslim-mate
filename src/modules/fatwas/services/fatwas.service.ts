import * as cheerio from "cheerio";
import { getHTMLContent } from "@/common/utils/web-scrapping/web-scrapping.utils";
import {
  FatwaSearch,
  FatwaSearchResults,
} from "../interfaces/fatwas.interfaces";

const BASE_URL = "https://www.islamweb.net";
export const fatwas = {
  async search(query: string, page: number = 1): Promise<FatwaSearchResults> {
    const data: FatwaSearch[] = [];

    const url = new URLSearchParams();
    url.set("debug_srch_url", "0");
    url.set("lang", "E");
    url.set("myRange", "25");
    url.set("synonym", "0");
    url.set("indexid", "-2");
    url.set("device", "0");
    url.set("generalsearch", "1");
    url.set("exact", "0");
    url.set("extended", "1");
    url.set("device", "0");
    url.set("generalsearch", "1");
    url.set("exact", "0");
    url.set("range", "1");
    url.set("start", ((page - 1) * 35).toString());
    url.set("txt", query);

    const articles = await getHTMLContent(
      `${BASE_URL}/ar/SearchEngine/arttab.php?${url.toString()}`,
    );
    const fatwas = await getHTMLContent(
      `${BASE_URL}/ar/SearchEngine/fattab.php?${url.toString()}`,
    );
    const $ = cheerio.load(`${articles}${fatwas}`);

    $("body > div.global-searchresult > ul > li").each((index, element) => {
      const title = $(element).find("h5 a").text().trim();
      const link = $(element).find("h5 a").attr("href") || "";
      const description = $(element).find(".desc").text().trim();
      data.push({
        title,
        link: `${BASE_URL}${link}`,
        description,
      });
    });

    return {
      data,
      currentPage: 1,
      totalPages: 1,
      total: data.length,
    };
  },

  async searchAll(
    query: string,
    maxPage?: number,
  ): Promise<FatwaSearchResults> {
    const allData: FatwaSearch[] = [];
    let page = 1;
    let totalPages = 1;
    let total = 0;
    let hasMore = true;

    while (hasMore) {
      console.log(`Scraping page ${page}...`);

      const result = await this.search(query, page);

      if (result.data.length === 0) {
        hasMore = false;
      } else {
        allData.push(...result.data);
        page++;
        totalPages += result.totalPages;
        total += result.total;
      }

      if (maxPage) {
        if (page >= maxPage) {
          hasMore = false;
        }
      }
    }

    return {
      data: allData,
      currentPage: 1,
      totalPages,
      total,
    };
  },

  async getDetails(title: string): Promise<string> {
    const url = new URLSearchParams();
    url.set("proximity", "");
    url.set("stopwords", "");
    url.set("root", "0");
    url.set("searchExact", "0");
    url.set("searchText", title);
    url.set("searchType", "0");
    url.set("searchKey", "");
    const content = await getHTMLContent(
      `https://www.islamweb.net/en/article/141042/zakat-ul-fitr?${url.toString()}`,
    );

    const $ = cheerio.load(content);
    const fatwa = $(
      "body > div:nth-child(1) > div.portalpage > section > div.right-nav.fatwalist > div:nth-child(4)",
    )
      .text()
      .trim();

    return fatwa;
  },

  async getFatwasOfTheWeek(): Promise<string> {
    return "";
  },
};
