import { useState, useMemo } from 'react';
import { useNewsArchive } from '../../hooks/useNewsArchive';
import { X, Search, Filter, ExternalLink } from 'lucide-react';
import { NewsArticle } from '../../types/news';
import { formatDate, formatTime } from '../../utils/formatter';

interface NewsArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsArchiveModal({ isOpen, onClose }: NewsArchiveModalProps) {
  const { archive } = useNewsArchive();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSource, setFilterSource] = useState('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Extract unique sources for filter
  const sources = useMemo(() => {
    const unique = Array.from(new Set(archive.map(a => a.source.name)));
    return ['all', ...unique];
  }, [archive]);

  // Filter and sort
  const filtered = useMemo(() => {
    let items = [...archive];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(a => 
        a.title.toLowerCase().includes(q) || 
        a.description.toLowerCase().includes(q)
      );
    }

    // Filter by source
    if (filterSource !== 'all') {
      items = items.filter(a => a.source.name === filterSource);
    }

    // Sort
    if (sortOrder === 'newest') {
      items.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    } else {
      items.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
    }

    return items;
  }, [archive, searchQuery, filterSource, sortOrder]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-4xl w-full shadow-2xl p-6 flex flex-col max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-[#8ab4f8]" /> News Archive
          </h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
        </div>

        {/* Filters and search */}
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
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="bg-black/40 text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0033a0]"
          >
            {sources.map(src => (
              <option key={src} value={src}>{src === 'all' ? 'All Sources' : src}</option>
            ))}
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
            className="bg-black/40 text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0033a0]"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* Archive list */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
          {filtered.length === 0 ? (
            <div className="text-center text-white/50 py-8">No articles found.</div>
          ) : (
            filtered.map((article, idx) => (
              <div key={article.url} className="bg-black/20 rounded-lg p-3 border border-white/5 flex gap-3 items-start hover:bg-black/30 transition">
                <div className="text-white/40 text-xs font-mono w-6 flex-shrink-0 pt-1">{idx + 1}</div>
                {article.image && (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-20 h-14 object-cover rounded-lg flex-shrink-0"
                    loading="lazy"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-sm font-semibold truncate">{article.title}</h3>
                  <p className="text-white/60 text-xs line-clamp-2 mt-1">{article.description}</p>
                  <div className="flex flex-wrap gap-2 mt-1 text-[10px] text-white/40">
                    <span>{article.source.name}</span>
                    <span>•</span>
                    <span>{formatDate(article.publishedAt)} {formatTime(article.publishedAt)}</span>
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