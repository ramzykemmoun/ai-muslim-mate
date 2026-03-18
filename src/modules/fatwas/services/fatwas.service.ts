import * as cheerio from "cheerio";
import { getHTMLContent } from "@/common/utils/web-scrapping/web-scrapping.utils";
import {
  FatwaSearch,
  FatwaSearchResults,
} from "../interfaces/fatwas.interfaces";

export const fatwas = {
  async search(query: string): Promise<FatwaSearchResults> {
    const content = await getHTMLContent(
      `https://www.islamweb.net/ar/SearchEngine/arttab.php?debug_srch_url=0&lang=E&synonym=0&extended=0&device=0&generalsearch=1&exact=0&range=0&txt=zakat`,
    );

    const $ = cheerio.load(content);

    const data: FatwaSearch[] = [];
    $("body > div.global-searchresult > ul > li").each((index, element) => {
      const title = $(element).find("h5 a").text().trim();
      const link = $(element).find("h5 a").attr("href") || "";
      const description = $(element).find(".desc").text().trim();
      data.push({ title, link, description });
    });

    return {
      data,
      currentPage: 1,
      totalPages: 1,
      total: data.length,
    };
  },

  async getDetails(title: string): Promise<string> {
    const content = await getHTMLContent(
      "https://www.islamweb.net/en/article/141042/zakat-ul-fitr?proximity=&stopwords=&root=0&searchExact=0&searchText=zakat&searchType=0&searchKey=141042",
    );
    const $ = cheerio.load(content);
    const fatwa = $(
      "body > div:nth-child(1) > div.portalpage > section > div.right-nav.fatwalist > div:nth-child(4)",
    )
      .text()
      .trim();

    return fatwa;
  },
};
