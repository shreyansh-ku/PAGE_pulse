import axios from "axios";
import * as cheerio from "cheerio";

export const analyzeWebsite = async (url) => {
  const startTime = Date.now();

  const response = await axios.get(url, {
    timeout: 10000,
    headers: {
      "User-Agent": "Mozilla/5.0",
    },
  });

  const responseTime = Date.now() - startTime;

  const html = response.data;

  const $ = cheerio.load(html);

  const title = $("title").text().trim();

  const metaDescription =
    $('meta[name="description"]').attr("content") || "Not Found";

  const h1Count = $("h1").length;

  const missingAltImages = $("img").filter((i, img) => {
    return !$(img).attr("alt");
  }).length;

  const wordCount = $("body")
    .text()
    .replace(/\s+/g, " ")
    .trim()
    .split(" ").length;

  return {
    status: response.status,
    responseTime,
    title,
    metaDescription,
    h1Count,
    missingAltImages,
    wordCount,
  };
};