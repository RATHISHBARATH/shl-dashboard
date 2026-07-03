import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Search,
  X,
} from "lucide-react";
import { useNewsArchive } from "../hooks/useNewsArchive";
import {
  formatDate,
  formatTime,
} from "../utils/formatter";

interface NewsArchivePopupProps {
  isOpen: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLButtonElement>;
}

export default function NewsArchivePopup({
  isOpen,
  onClose,
  anchorRef,
}: NewsArchivePopupProps) {
  const { archive } = useNewsArchive();

  const popupRef =
    useRef<HTMLDivElement>(null);

  const [position, setPosition] =
    useState({
      top: 0,
      left: 0,
    });

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    if (isOpen && anchorRef.current) {
      const rect =
        anchorRef.current.getBoundingClientRect();

      setPosition({
        top: rect.bottom + 18,
        left: rect.left - 73,
      });
    }
  }, [isOpen, anchorRef]);

  useEffect(() => {
    const handleClickOutside = (
      e: MouseEvent
    ) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(
          e.target as Node
        ) &&
        anchorRef.current &&
        !anchorRef.current.contains(
          e.target as Node
        )
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener(
        "mousedown",
        handleClickOutside
      );
    }

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, [isOpen, onClose, anchorRef]);

  useEffect(() => {
    const handleEscape = (
      e: KeyboardEvent
    ) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener(
        "keydown",
        handleEscape
      );
    }

    return () =>
      document.removeEventListener(
        "keydown",
        handleEscape
      );
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getImage = (
    article: any
  ) => {
    if (
      article.image &&
      article.image !== "" &&
      article.image !== "null"
    ) {
      return article.image;
    }

    return "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=225&fit=crop&auto=format";
  };

  const openArticle = (
    url: string
  ) => {
    if (url) {
      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  const filteredArchive =
    archive.filter((article) => {
      if (!search.trim()) return true;

      const query =
        search.toLowerCase();

      return (
        article.title
          ?.toLowerCase()
          .includes(query) ||
        article.description
          ?.toLowerCase()
          .includes(query) ||
        article.source?.name
          ?.toLowerCase()
          .includes(query)
      );
    });

  const getStatus = (
    article: any
  ) => {
    const age =
      Date.now() -
      new Date(
        article.publishedAt
      ).getTime();

    if (age < 1000 * 60 * 60) {
      return "new";
    }

    if (
      age <
      1000 * 60 * 60 * 24
    ) {
      return "recent";
    }

    return "old";
  };

  return (
    <div
      ref={popupRef}
      className="fixed z-[9999] w-[220px] max-h-[340px] bg-[#202124] border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200"
      style={{
        top: position.top,
        left: position.left,
      }}
    >
      {/* Header */}

      <div className="flex justify-between items-center p-3 border-b border-white/10 bg-[#2a2b30] shrink-0">

        <h3 className="text-white text-sm font-semibold">
          News Archive
        </h3>

        <button
          onClick={onClose}
          className="text-white/50 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

      </div>

      {/* Search */}

      <div className="p-2 border-b border-white/10 bg-[#202124]">

        <div className="relative">

          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />

          <input
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search news..."
            className="w-full rounded-lg bg-black/20 border border-white/10 pl-8 pr-2 py-1.5 text-[11px] text-white placeholder:text-white/30 outline-none focus:border-blue-500"
          />

        </div>

      </div>

      {/* Archive */}

      <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar overscroll-contain">

                {filteredArchive.length === 0 ? (

          <div className="text-center text-white/40 py-8 text-sm">
            No archived articles found.
          </div>

        ) : (

          filteredArchive.map((article, idx) => (

            <div
              key={article.url}
              onClick={() => openArticle(article.url)}
              className="bg-black/20 rounded-lg p-2 border border-white/5 hover:bg-black/40 hover:border-white/10 transition cursor-pointer flex gap-2 items-start group"
            >

              {/* Status Dot */}

              <div className="flex items-center justify-center w-4 flex-shrink-0 pt-1">

                {getStatus(article) === "new" ? (

                  <span
                    className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"
                    title="New article"
                  />

                ) : getStatus(article) === "recent" ? (

                  <span
                    className="w-2 h-2 rounded-full bg-green-500"
                    title="Recent article"
                  />

                ) : (

                  <span
                    className="w-2 h-2 rounded-full bg-white/20"
                  />

                )}

              </div>

              {/* Thumbnail */}

              <img
                src={getImage(article)}
                alt={article.title}
                className="w-8 h-8 object-cover rounded flex-shrink-0"
                loading="lazy"
                onError={(e) => {
                  (
                    e.target as HTMLImageElement
                  ).src =
                    "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=225&fit=crop&auto=format";
                }}
              />

              {/* Content */}

              <div className="flex-1 min-w-0">

                <div className="flex items-center justify-between gap-2">

                  <span className="text-white/40 text-[10px] font-mono">
                    #{idx + 1}
                  </span>

                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-white/50">
                    {article.source?.name || "Unknown"}
                  </span>

                </div>

                <p className="text-white text-xs font-medium line-clamp-1 mt-1 group-hover:text-blue-400 transition-colors">
                  {article.title}
                </p>

                <p className="text-white/60 text-[10px] line-clamp-2 mt-0.5">
                  {article.description ||
                    "No summary available."}
                </p>

                <div className="flex items-center gap-2 mt-1 text-[9px] text-white/40">

                  <span>
                    {formatDate(article.publishedAt)}
                  </span>

                  <span>•</span>

                  <span>
                    {formatTime(article.publishedAt)}
                  </span>

                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openArticle(article.url);
                  }}
                  className="text-blue-400 hover:text-blue-300 text-[10px] flex items-center gap-1 mt-1 group-hover:underline"
                >

                  Read More

                  <ExternalLink className="w-3 h-3" />

                </button>

              </div>

            </div>

          ))

        )}

      </div>

      {/* Footer */}

      <div className="p-2 border-t border-white/10 bg-[#2a2b30] text-center text-[10px] text-white/30 shrink-0">

        {filteredArchive.length} archived articles

      </div>

    </div>
  );
}