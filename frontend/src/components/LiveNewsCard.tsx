import { useEffect, useState } from 'react';
import { useNews } from '../hooks/useNews';
import { useNewsArchive } from '../hooks/useNewsArchive';
import { Newspaper, ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';

export default function LiveNewsCard() {
  const { articles, loading, error, refresh } = useNews();
  const { addToArchive } = useNewsArchive();
  const [displayedArticles, setDisplayedArticles] = useState<any[]>([]);

  useEffect(() => {
    if (articles.length > 0) {
      addToArchive(articles);
      setDisplayedArticles(articles.slice(0, 3));
    }
  }, [articles, addToArchive]);

  const getImage = (article: any) => {
    if (article.image && article.image !== 'null' && article.image !== '') {
      return article.image;
    }
    return 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=225&fit=crop&auto=format';
  };

  const formatDateTime = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
           ' · ' +
           date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (loading && displayedArticles.length === 0) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2 h-full">
        <div className="flex justify-between items-center">
          <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">Tech News</h4>
          <span className="bg-[#0033a0] text-white text-[8px] px-2 py-0.5 rounded-full animate-pulse">Live</span>
        </div>
        <div className="space-y-3 mt-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3 animate-pulse">
              <div className="w-16 h-16 bg-white/10 rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 bg-white/10 rounded w-3/4" />
                <div className="h-2 bg-white/10 rounded w-1/2" />
                <div className="h-2 bg-white/10 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2 h-full">
        <div className="flex justify-between items-center">
          <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">Tech News</h4>
          <span className="bg-[#0033a0] text-white text-[8px] px-2 py-0.5 rounded-full">Live</span>
        </div>
        <div className="flex flex-col items-center justify-center flex-1 gap-3 py-4">
          <AlertCircle className="w-8 h-8 text-red-400/60" />
          <p className="text-white/60 text-sm text-center">{error}</p>
          <button
            onClick={refresh}
            className="flex items-center gap-2 px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white text-xs transition"
          >
            <RefreshCw className="w-3 h-3" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!loading && !error && displayedArticles.length === 0) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2 h-full">
        <div className="flex justify-between items-center">
          <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">Tech News</h4>
          <span className="bg-[#0033a0] text-white text-[8px] px-2 py-0.5 rounded-full">Live</span>
        </div>
        <div className="flex flex-col items-center justify-center flex-1 gap-2 py-6">
          <Newspaper className="w-8 h-8 text-white/20" />
          <p className="text-white/40 text-sm">No news available at the moment</p>
          <button
            onClick={refresh}
            className="flex items-center gap-2 px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white text-xs transition"
          >
            <RefreshCw className="w-3 h-3" />
            Refresh
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2 h-full">
      <div className="flex justify-between items-center mb-1">
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">Tech News</h4>
        <div className="flex items-center gap-2">
          <span className="bg-[#0033a0] text-white text-[8px] px-2 py-0.5 rounded-full">Live</span>
          <button onClick={refresh} className="text-white/40 hover:text-white transition p-1 rounded-full hover:bg-white/10" title="Refresh news">
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 max-h-[240px] overflow-y-auto custom-scrollbar pr-1">
        {displayedArticles.map((article, idx) => (
          <div
            key={idx}
            className="flex gap-3 bg-black/20 rounded-lg p-2 border border-white/5 hover:bg-black/40 hover:border-white/10 transition-all duration-200 group"
          >
            <div className="relative w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-white/5">
              <img
                src={getImage(article)}
                alt={article.title}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=225&fit=crop&auto=format';
                }}
              />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <h5 className="text-white text-sm font-medium line-clamp-1 group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h5>
                <p className="text-white/60 text-xs line-clamp-2 mt-0.5">
                  {article.description || 'No summary available.'}
                </p>
              </div>
              
              {/* ⬇️ FIXED ROW HERE ⬇️ */}
              <div className="flex items-center justify-between mt-1 min-w-0">
                <div className="flex items-center gap-2 text-[10px] text-white/40 min-w-0 flex-1">
                  <span className="truncate max-w-[60px]">{article.source?.name || 'Unknown'}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20 shrink-0" />
                  <span className="whitespace-nowrap shrink-0">{formatDateTime(article.publishedAt)}</span>
                </div>
                {/* Added 'shrink-0' and 'ml-2' below to protect this link from being cut off */}
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 text-[10px] flex items-center gap-0.5 transition-colors shrink-0 ml-2"
                >
                  Read <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              {/* ⬆️ END FIX ⬆️ */}
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}