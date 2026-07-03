import { NewsArticle } from "../types/news";
import { deduplicate } from "../utils/deduplicate";
import {
  TOPICS,
  EXCLUDED_KEYWORDS,
} from "../constants/news";

const BASE_URL = "/api/news";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800";

const containsKeyword = (text: string, keywords: string[]) => {
  const lower = text.toLowerCase();

  return keywords.some((keyword) =>
    lower.includes(keyword.toLowerCase())
  );
};

export const fetchNews = async (): Promise<NewsArticle[]> => {
  try {
    const params = new URLSearchParams({
      category: "technology",
      language: "en",
    });

    const response = await fetch(
      `${BASE_URL}?${params.toString()}`,
      {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      }
    );

    const body = await response.text();

    if (!response.ok) {
      console.error(body);
      throw new Error(body);
    }

    const json = JSON.parse(body);

    if (json.status !== "success") {
      throw new Error(
        json.results?.message ??
          "Unable to fetch latest news."
      );
    }

    const articles: NewsArticle[] = (json.results ?? [])
      .filter((item: any) => {
        const searchable = `
          ${item.title ?? ""}
          ${item.description ?? ""}
          ${item.content ?? ""}
        `;

        if (
          containsKeyword(
            searchable,
            EXCLUDED_KEYWORDS
          )
        ) {
          return false;
        }

        return containsKeyword(searchable, TOPICS);
      })
      .map((item: any) => ({
        title: item.title ?? "Untitled",

        description:
          item.description ?? "No description available.",

        content: item.content ?? "",

        url: item.link ?? "#",

        image:
          item.image_url ??
          item.image ??
          DEFAULT_IMAGE,

        publishedAt:
          item.pubDate ??
          new Date().toISOString(),

        source: {
          name:
            item.source_name ??
            item.source_id ??
            "Unknown",

          url:
            item.source_url ??
            "",
        },
      }));

    articles.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() -
        new Date(a.publishedAt).getTime()
    );

    return deduplicate(articles, "url");
  } catch (err: any) {
    console.error("NewsData Error:", err);

    throw new Error(
      err.message ??
        "Unable to load technology news."
    );
  }
};