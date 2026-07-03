import { useState, useEffect } from "react";
import { X, Search, Filter, ExternalLink } from "lucide-react";

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  image: string;
  url: string;
  category: string;
}

interface NewsArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsArchiveModal({ isOpen, onClose }: NewsArchiveModalProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    if (isOpen) {
      // Load from localStorage or fetch from backend
      const stored = localStorage.getItem("news_archive");
      if (stored) {
        setArticles(JSON.parse(stored));
      } else {
        // fallback – fetch from API
        fetch("/api/news/archive")
          .then((res) => res.json())
          .then((data) => setArticles(data));
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = articles.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || a.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["all", ...new Set(articles.map((a) => a.category))];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-4xl w-full shadow-2xl p-6 flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#8ab4f8]" /> News Archive
          </h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-black/40 text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0033a0]"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-black/40 text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0033a0]"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat === "all" ? "All Categories" : cat}</option>
            ))}
          </select>
        </div>

        {/* Archive List */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
          {filtered.length === 0 ? (
            <div className="text-center text-white/50 py-8">No articles found.</div>
          ) : (
            filtered.map((article, idx) => (
              <div key={article.id} className="bg-black/20 rounded-lg p-3 border border-white/5 flex gap-3 items-start">
                <div className="text-white/40 text-xs font-mono w-6 flex-shrink-0 pt-1">{idx + 1}</div>
                <img
                  src={article.image || "https://via.placeholder.com/80"}
                  alt={article.title}
                  className="w-20 h-14 object-cover rounded-lg flex-shrink-0"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-sm font-semibold truncate">{article.title}</h3>
                  <p className="text-white/60 text-xs line-clamp-2 mt-1">{article.summary}</p>
                  <div className="flex flex-wrap gap-2 mt-1 text-[10px] text-white/40">
                    <span>{article.source}</span>
                    <span>•</span>
                    <span>{article.publishedAt}</span>
                    <span>•</span>
                    <span className="bg-[#0033a0]/30 text-[#8ab4f8] px-1.5 py-0.5 rounded">{article.category}</span>
                  </div>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 text-xs hover:text-blue-300 flex items-center gap-1 mt-1"
                  >
                    Read More <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 text-xs text-white/40 border-t border-white/5 pt-3 text-center">
          {filtered.length} articles archived
        </div>
      </div>
    </div>
  );
}