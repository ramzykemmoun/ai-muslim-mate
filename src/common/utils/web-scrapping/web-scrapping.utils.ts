import * as cheerio from "cheerio";

const URL = "https://quotes.toscrape.com/";

export async function scrape() {
  const res = await fetch(URL);
  const html = await res.text();

  const $ = cheerio.load(html);
  const quotes: any[] = [];

  $(".quote").each((_i, el) => {
    const text = $(el).find(".text").text().trim();
    const author = $(el).find(".author").text().trim();

    const tags: string[] = [];
    $(el)
      .find(".tags .tag")
      .each((_j, tagEl) => {
        tags.push($(tagEl).text().trim());
      });
    quotes.push({ text, author, tags });
  });

  return JSON.stringify(quotes, null, 2);
}
