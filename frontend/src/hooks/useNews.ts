import { useState, useEffect, useCallback, useRef } from "react";
import { fetchNews } from "../api/newsApi";
import { NewsArticle } from "../types/news";
import {
  CACHE_KEY,
  CACHE_DURATION,
  POLL_INTERVAL_MS,
} from "../constants/news";

export const useNews = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetch, setLastFetch] = useState<Date | null>(null);

  const isFetching = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadNews = useCallback(
    async (force = false) => {
      if (isFetching.current) return;

      isFetching.current = true;

      try {
        setError(null);

        if (!force) {
          const cached = localStorage.getItem(CACHE_KEY);

          if (cached) {
            try {
              const parsed = JSON.parse(cached);

              if (
                parsed.timestamp &&
                Date.now() - parsed.timestamp < CACHE_DURATION
              ) {
                setArticles(parsed.articles ?? []);
                setLastFetch(new Date(parsed.timestamp));
                setLoading(false);
                isFetching.current = false;
                return;
              }
            } catch {
              localStorage.removeItem(CACHE_KEY);
            }
          }
        }

        setLoading(true);

        const latestNews = await fetchNews();

        latestNews.sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() -
            new Date(a.publishedAt).getTime()
        );

        setArticles(latestNews);

        const now = Date.now();

        setLastFetch(new Date(now));

        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            timestamp: now,
            articles: latestNews,
          })
        );
      } catch (err: any) {
        console.error(err);

        setError(
          err.message ??
            "Unable to fetch latest technology news."
        );
      } finally {
        isFetching.current = false;
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    loadNews();

    timerRef.current = setInterval(() => {
      loadNews();
    }, POLL_INTERVAL_MS);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [loadNews]);

  return {
    articles,
    loading,
    error,
    lastFetch,
    refresh: () => loadNews(true),
  };
};