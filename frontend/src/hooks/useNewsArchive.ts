import { useState, useEffect, useCallback } from "react";
import { NewsArticle } from "../types/news";
import {
  ARCHIVE_STORAGE_KEY,
  MAX_ARCHIVE_SIZE,
} from "../constants/news";

export interface ArchivedNews extends NewsArticle {
  id: string;
  label: string;
  number: number;
  seen: boolean;
  updated: boolean;
  archived: boolean;
  archivedAt: number;
}

const loadArchive = (): ArchivedNews[] => {
  try {
    const data = localStorage.getItem(
      ARCHIVE_STORAGE_KEY
    );

    if (!data) return [];

    return JSON.parse(data);
  } catch {
    localStorage.removeItem(
      ARCHIVE_STORAGE_KEY
    );

    return [];
  }
};

const saveArchive = (
  items: ArchivedNews[]
) => {
  localStorage.setItem(
    ARCHIVE_STORAGE_KEY,
    JSON.stringify(items)
  );
};

const renumberNews = (
  items: ArchivedNews[]
): ArchivedNews[] => {
  return items.map((item, index) => ({
    ...item,

    number: index + 1,

    label:
      index === 0
        ? item.updated
          ? "Updated News 1"
          : "News 1"
        : `News ${index + 1}`,
  }));
};

export const useNewsArchive = () => {
      const [archive, setArchive] = useState<ArchivedNews[]>([]);

  useEffect(() => {
    setArchive(loadArchive());
  }, []);

  const latest = archive.slice(0, 3);

  const history = archive.slice(3);

  const persistArchive = (
    items: ArchivedNews[]
  ) => {
    saveArchive(items);
    setArchive(items);
  };

    const addToArchive = useCallback(
    (news: NewsArticle[]) => {
      if (!news.length) return;

      setArchive((previous) => {
        const previousMap = new Map(
          previous.map((item) => [item.url, item])
        );

        const incoming: ArchivedNews[] = news.map(
          (article) => {
            const existing = previousMap.get(
              article.url
            );

            const updated =
              existing &&
              (
                existing.title !== article.title ||
                existing.description !== article.description ||
                existing.content !== article.content ||
                existing.image !== article.image
              );

            return {
              ...article,

              id:
                existing?.id ??
                crypto.randomUUID(),

              seen:
                existing?.seen ?? false,

              updated:

                updated ?? false,

              archived: false,

              archivedAt: Date.now(),

              number: 0,

              label: "",
            };
          }
        );

        const merged = [
          ...incoming,

          ...previous,
        ];

        const unique = merged.filter(
          (item, index, self) =>
            index ===
            self.findIndex(
              (x) => x.url === item.url
            )
        );

        unique.sort(
          (a, b) =>
            new Date(
              b.publishedAt
            ).getTime() -
            new Date(
              a.publishedAt
            ).getTime()
        );

        const numbered =
          renumberNews(unique).slice(
            0,
            MAX_ARCHIVE_SIZE
          );

        saveArchive(numbered);

        return numbered;
      });
    },
    []
  );

    const markAsSeen = useCallback(
    (url: string) => {
      setArchive((previous) => {
        const updated = previous.map((article) =>
          article.url === url
            ? {
                ...article,
                seen: true,
              }
            : article
        );

        saveArchive(updated);

        return updated;
      });
    },
    []
  );

  const markAllAsSeen = useCallback(() => {
    setArchive((previous) => {
      const updated = previous.map((article) => ({
        ...article,
        seen: true,
      }));

      saveArchive(updated);

      return updated;
    });
  }, []);

    const clearArchive = useCallback(() => {
    localStorage.removeItem(
      ARCHIVE_STORAGE_KEY
    );

    setArchive([]);
  }, []);

  const getLatestNews = useCallback(() => {
    return archive.slice(0, 3);
  }, [archive]);

  const getHistory = useCallback(() => {
    return archive.slice(3);
  }, [archive]);

  const getUnreadCount = useCallback(() => {
    return archive.filter(
      (item) => !item.seen
    ).length;
  }, [archive]);

  const hasUnread = useCallback(() => {
    return archive.some(
      (item) => !item.seen
    );
  }, [archive]);

    return {
    archive,

    latest,

    history,

    addToArchive,

    markAsSeen,

    markAllAsSeen,

    clearArchive,

    getLatestNews,

    getHistory,

    getUnreadCount,

    hasUnread,
  };
};