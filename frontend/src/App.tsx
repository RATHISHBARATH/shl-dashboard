import { useState, useEffect, useRef } from "react";
import { useNatureBackground } from "./hooks/useNatureBackground";
import { Routes, Route, useNavigate, useSearchParams, Link, useLocation } from "react-router-dom";
import { 
  Loader2, Mic, Zap, CheckCircle, Settings, User, LayoutGrid, Activity, Search, 
  Share2, Bookmark, RefreshCw, Copy, ExternalLink, Moon, Sun, Bell, MoreVertical 
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { v4 as uuidv4 } from "uuid";
import { useTranslation } from "react-i18next";

import BraveHeader from "./components/BraveHeader";
import BraveSearch from "./components/BraveSearch";
import AssessmentCard from "./components/AssessmentCard";
import AIAssistant from "./components/AIAssistant";
import HistoryModal from "./components/HistoryModal";
import JSONViewerModal from "./components/JSONViewerModal";
import ConversationTimeline from "./components/ConversationTimeline";
import CommandPalette from "./components/CommandPalette";
import AppsMenu from "./components/AppsMenu";
import ImageGallery from "./components/ImageGallery";
import ProfileModal from "./components/ProfileModal";
import InsightsModal from "./components/InsightsModal";
import APIStatusModal from "./components/APIStatusModal";
import BackgroundSelectorModal from "./components/BackgroundSelectorModal";
import DigitalClock from "./components/DigitalClock";

// 🔥 New dashboard and news components
import SystemHealthCard from "./components/SystemHealthCard";
import SystemStatsCard from "./components/SystemStatsCard";
import LiveNewsCard from "./components/LiveNewsCard";
// ℹ️ NewsArchiveModal removed — News Archive is now a self-contained popup
// rendered directly inside BraveHeader (see BraveHeader.tsx), anchored to
// the Activity icon via isArchiveOpen / toggleArchive.

import { fetchChat, searchAssessments } from "./api/client";

interface AssessmentItem {
  id?: string; name: string; url: string; test_type: string; duration?: string;
  adaptive?: string; remote?: string; description?: string; keys?: string[];
  score?: number; reasons?: string[]; skills?: string[]; role?: string; seniority?: string; category?: string;
}
interface Conversation {
  id: string; timestamp: Date; query: string; messages: any[]; requestPayload: any;
  responseData: any; assistantReply: string; results: AssessmentItem[]; turnCount: number;
  status: string; durationMs: number; pinned?: boolean;
}

// ==========================================
// 1. LANDING PAGE (LAYOUT PERFECTLY RESTORED, GHOST BLOCK REMOVED)
// ==========================================
function LandingPage({ 
  onSearch, onReset, loading, hasSearched, results, assistantReply,
  onHistoryClick, onGalleryClick, onProfileClick, onAppsClick, onOpenBgSelector, 
  onHealthClick, onInsightsClick, onApiStatusClick,
  onNextRandom,     // <-- NEW: manual skip
  isRandomMode,     // <-- NEW: random mode flag
  bgUrl,            // <-- NEW: receive bgUrl as a prop
  isArchiveOpen,    // <-- NEW: News Archive popup open state
  toggleArchive     // <-- NEW: News Archive popup toggle
}: { 
  onSearch: (query: string) => void; onReset: () => void; 
  loading: boolean; hasSearched: boolean; results: AssessmentItem[]; assistantReply: string;
  onHistoryClick: () => void; onGalleryClick: () => void; onProfileClick: () => void;
  onAppsClick: () => void; onOpenBgSelector: () => void;
  onHealthClick: () => void; onInsightsClick: () => void; onApiStatusClick: () => void;
  onNextRandom: () => void;
  isRandomMode: boolean;
  bgUrl: string; // <-- NEW: Add to type definition
  isArchiveOpen: boolean;
  toggleArchive: () => void;
}) {
  
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const location = useLocation();

  if (location.pathname.startsWith('/search')) {
    return (
      <div className="relative z-10 w-full flex flex-col items-center justify-center pt-20">
        <BraveSearch onSearch={onSearch} disabled={loading} />
      </div>
    );
  }

  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim()) onSearch(query);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* ✅ FIX: Removed key={seed} – CSS transition now animates smoothly */}
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000" 
          style={{ backgroundImage: bgUrl ? `url('${bgUrl}')` : 'none' }} 
        />
        <div className={`absolute inset-0 ${bgUrl ? 'bg-black/60 backdrop-blur-[2px]' : 'bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a]'}`} />
      </div>
      
      {/* --- HEADER EXACTLY WHERE IT SHOULD BE --- */}
      <BraveHeader 
        onHistoryClick={onHistoryClick}
        onGalleryClick={onGalleryClick}
        onProfileClick={onProfileClick}
        onAppsClick={onAppsClick}
        onOpenBgSelector={onOpenBgSelector}
        onHomeClick={onReset}
        onHealthClick={onHealthClick}        // Kept for interface compatibility
        onInsightsClick={onInsightsClick}
        onApiStatusClick={onApiStatusClick}
        onNextRandom={onNextRandom}
        isRandomMode={isRandomMode}
        isArchiveOpen={isArchiveOpen}         // <-- NEW: drives the News Archive popup
        toggleArchive={toggleArchive}         // <-- NEW: opens/closes the News Archive popup
      />
      
      {/* --- RESTORED CENTER CONTAINER WITH CORRECT pt-20 PADDING --- */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center pt-20">
        {hasSearched && (
          <button onClick={onReset} className="absolute top-12 left-4 text-white/80 hover:text-white text-sm font-medium underline underline-offset-4 cursor-pointer transition">
            ← {t('backToHome')}
          </button>
        )}

        {/* --- DIGITAL CLOCK (MOVED UP 19px TO 79px, FONT SET TO 100px) --- */}
        <div className="w-full flex justify-center relative top-[-79px]">
          <div className="text-[100px] leading-none">
            <DigitalClock />
          </div>
        </div>

        {/* --- SEARCH BAR --- */}
        <div className="mt-2 w-full max-w-xl">
          <BraveSearch onSearch={onSearch} disabled={loading} />
        </div>

        {loading && ( <div className="mt-8 flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"><Loader2 className="w-5 h-5 animate-spin text-white" /><span className="text-white/80 text-sm">{t('processing')}</span></div> )}
        
        {/* --- LIVE DASHBOARD CARDS (Replace old BraveWidgets) --- */}
        {!loading && !hasSearched && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-[900px] mt-12">
            <SystemHealthCard />
            <SystemStatsCard />
            <LiveNewsCard />
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 2. SEARCH RESULTS PAGE (BRAVE-STYLE, NO THEME TOGGLE)
// ==========================================
function SearchResultsPage({ 
  results, loading, assistantReply, onRefresh, onHistoryClick, onProfileClick 
}: { 
  results: AssessmentItem[], loading: boolean, assistantReply: string,
  onRefresh: () => void, onHistoryClick: () => void, onProfileClick: () => void 
}) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();
  const [displayCount, setDisplayCount] = useState(5);
  const [sortBy, setSortBy] = useState('relevance');
  const [filterRole, setFilterRole] = useState('all');

  const handleNewSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newQuery = formData.get('q') as string;
    if (newQuery.trim()) { navigate(`/search?q=${encodeURIComponent(newQuery)}`); onRefresh(); }
  };

  const copyCurrentLink = () => { navigator.clipboard.writeText(window.location.href); toast.success("Link copied to clipboard!"); };

  let processedResults = [...results];
  const uniqueRoles = ['all', ...new Set(results.map(r => r.role).filter(Boolean) as string[])];
  if (filterRole !== 'all') processedResults = processedResults.filter(r => r.role === filterRole);
  if (sortBy === 'score') processedResults.sort((a, b) => (b.score || 0) - (a.score || 0));

  const topResult = processedResults.length > 0 ? processedResults[0] : null;

  return (
    <div className="min-h-screen font-sans relative overflow-x-hidden bg-white text-gray-800">
      <header className="sticky top-0 z-50 border-b px-4 md:px-8 py-3 bg-white border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center gap-4 md:gap-6 flex-wrap md:flex-nowrap">
          <Link to="/" className="flex items-center gap-1.5 text-xl font-bold cursor-pointer hover:text-blue-600 transition-colors text-gray-900">
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px]">SHL</span> Search
          </Link>
          <form onSubmit={handleNewSearch} className="flex-1 max-w-xl hidden md:block relative w-full">
            <input name="q" defaultValue={query} className="w-full px-4 py-2.5 pl-4 pr-10 rounded-full text-[15px] outline-none transition-all shadow-none border border-transparent focus:border-gray-300 bg-[#f1f3f4] focus:bg-white" placeholder="Search..." />
            <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 transition-colors"><Search className="w-4 h-4" /></button>
          </form>
          <div className="flex items-center gap-2 sm:gap-3 ml-auto text-gray-500">
            <button onClick={onRefresh} className="p-2 rounded-full hover:bg-gray-100 transition"><RefreshCw className="w-5 h-5" /></button>
            <button onClick={copyCurrentLink} className="p-2 rounded-full hover:bg-gray-100 transition"><Copy className="w-5 h-5" /></button>
            <button onClick={onHistoryClick} className="p-2 rounded-full hover:bg-gray-100 transition"><Activity className="w-5 h-5" /></button>
            <button onClick={onProfileClick} className="p-2 rounded-full hover:bg-gray-100 transition"><User className="w-5 h-5" /></button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6 flex flex-col md:flex-row gap-10">
        <div className="flex-1 max-w-3xl min-w-0">
          <div className="flex items-center gap-6 border-b mb-6 overflow-x-auto whitespace-nowrap pb-px border-gray-200">
            <span className="text-blue-600 font-medium border-b-2 border-blue-600 pb-3 cursor-pointer">All</span>
            <span className="text-gray-500 font-medium pb-3 cursor-pointer hover:text-gray-800">Assessments</span>
            <span className="text-gray-500 font-medium pb-3 cursor-pointer hover:text-gray-800">Solutions</span>
          </div>

          {loading && (<div className="space-y-6 py-4">{[1, 2, 3].map((i) => (<div key={i} className="animate-pulse flex flex-col gap-2"><div className="h-5 w-1/2 rounded bg-gray-200"></div><div className="h-3 w-1/3 rounded bg-gray-200"></div><div className="h-10 w-full rounded bg-gray-100"></div></div>))}</div>)}

          {!loading && assistantReply && (<div className="mb-6 text-sm leading-relaxed pl-3 border-l-4 border-blue-500 py-2 px-4 rounded-r-lg bg-gray-50 text-gray-700">{assistantReply}</div>)}

          {!loading && processedResults.length > 0 && (
            <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
              <div className="text-sm font-medium text-gray-600">About {processedResults.length} results</div>
              <div className="flex flex-wrap gap-2">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="border rounded-md px-3 py-1.5 text-sm outline-none focus:border-blue-500 cursor-pointer bg-white border-gray-200 text-gray-800">
                  <option value="relevance">Sort by Relevance</option>
                  <option value="score">Sort by Score</option>
                </select>
                <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} className="border rounded-md px-3 py-1.5 text-sm outline-none focus:border-blue-500 cursor-pointer bg-white border-gray-200 text-gray-800">
                  {uniqueRoles.map(r => <option key={r} value={r}>{r === 'all' ? 'All Roles' : r}</option>)}
                </select>
              </div>
            </div>
          )}

          {!loading && processedResults.length > 0 ? (
            <div className="flex flex-col">
              {processedResults.slice(0, displayCount).map((item, idx) => (
                <div key={idx} className="py-4 border-b last:border-0 group transition-colors px-2 -mx-2 rounded-lg border-gray-100 hover:bg-gray-50/50">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="block text-xl hover:underline font-medium mb-1 text-[#1a0dab]">{item.name}</a>
                  <div className="flex flex-wrap items-center gap-2 text-sm mb-1 text-gray-500">
                    <span>{item.role || "General"}</span><span className="text-xs">•</span><span>{item.seniority || "Mid"}</span><span className="text-xs">•</span><span>{item.category || "Assessment"}</span>
                  </div>
                  <div className="text-sm leading-relaxed line-clamp-2 mb-2 text-gray-600">
                    {item.reasons?.join('; ') || item.description || "Top match based on your search criteria."}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="bg-[#e8f0fe] text-[#1967d2] text-xs font-semibold px-2 py-0.5 rounded border border-[#e8f0fe]">{item.test_type || 'K'}</span>
                    <span className={`text-xs font-semibold ${item.score && item.score >= 70 ? 'text-green-700' : 'text-yellow-600'}`}>{item.score ? `${item.score}% Match` : 'Match'}</span>
                  </div>
                </div>
              ))}
              {displayCount < processedResults.length && (<button onClick={() => setDisplayCount(prev => prev + 5)} className="mt-6 text-blue-600 hover:underline text-sm py-4 text-center block w-full border border-dashed rounded-lg hover:bg-gray-50 transition-colors border-gray-200">Load more results</button>)}
            </div>
          ) : !loading && processedResults.length === 0 && query && (
            <div className="text-center py-10 border border-dashed rounded-lg border-gray-200 text-gray-500">
              <p className="font-medium">No results found for <span className="font-semibold text-gray-800">"{query}"</span></p>
              <p className="text-sm mt-1 text-gray-400">Try adjusting your search terms or filters.</p>
            </div>
          )}
        </div>

        {!loading && topResult && (
          <div className="hidden md:block w-[340px] flex-shrink-0">
            <div className="sticky top-28 border rounded-xl p-6 shadow-sm transition-all duration-300 hover:shadow-md bg-[#f8f9fa] border-gray-200">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold leading-tight text-gray-900">{topResult.name}</h3>
                <span className="bg-[#1967d2] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">{topResult.score || 0}%</span>
              </div>
              <div className="text-sm mb-4 flex flex-wrap gap-x-2 text-gray-500">
                <span>{topResult.role || "Role"}</span><span>·</span><span>{topResult.seniority || "Level"}</span>
              </div>
              <p className="text-sm leading-relaxed mb-4 border-b pb-4 text-gray-700 border-gray-200">
                {topResult.reasons?.join('; ') || topResult.description || "Top recommendation based on your search query."}
              </p>
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">Skills Measured</div>
                <div className="flex flex-wrap gap-2">
                  {(topResult.skills || []).map((skill: string, i: number) => (<span key={i} className="px-2.5 py-1 border rounded text-xs shadow-sm transition-colors hover:bg-gray-100 cursor-default bg-white border-gray-200 text-gray-700">{skill}</span>))}
                  {(topResult.skills || []).length === 0 && (<span className="text-xs italic text-gray-400">No specific skills listed</span>)}
                </div>
              </div>
              <a href={topResult.url} target="_blank" rel="noopener noreferrer" className="block w-full mt-6 border text-sm font-medium px-4 py-2 rounded-lg text-center hover:bg-gray-50 transition-colors shadow-sm bg-white border-gray-300 text-gray-700">View Full Details</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 3. MAIN APP (ROUTER & SHARED STATE)
// ==========================================
function App() {
  const [results, setResults] = useState<AssessmentItem[]>([]);
  const [assistantReply, setAssistantReply] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [history, setHistory] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('shl_search_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [messages, setMessages] = useState<{role: 'user' | 'assistant'; content: string}[]>([]);
  const [conversationActive, setConversationActive] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  // ✅ Destructure refresh from the hook
  const { bgUrl, refresh, setCustomBg, enableRandomize, mode } = useNatureBackground();

  // Modal States
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isJSONViewerOpen, setIsJSONViewerOpen] = useState(false);
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);
  const [isAppsOpen, setIsAppsOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isInsightsOpen, setIsInsightsOpen] = useState(false);
  const [isApiStatusOpen, setIsApiStatusOpen] = useState(false);
  const [isBgSelectorOpen, setIsBgSelectorOpen] = useState(false);
  // 🆕 News Archive popup state (rendered inside BraveHeader, anchored to its Activity icon)
  const [isNewsArchiveOpen, setIsNewsArchiveOpen] = useState(false);
  const toggleArchive = () => setIsNewsArchiveOpen(prev => !prev);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);

  // 🔁 Only clear visual flag on Home. Do not destroy results.
  useEffect(() => {
    if (location.pathname === '/') {
      setHasSearched(false);
    }
  }, [location.pathname]);

  // Persist history
  useEffect(() => {
    localStorage.setItem('shl_search_history', JSON.stringify(history));
  }, [history]);

  const saveConversation = (query: string, msgs: any[], results: any[], reply: string, requestPayload?: any, responseData?: any) => {
    const newEntry: Conversation = {
      id: uuidv4(),
      timestamp: new Date(),
      query,
      messages: msgs,
      requestPayload,
      responseData,
      assistantReply: reply,
      results,
      turnCount: msgs.length,
      status: 'completed',
      durationMs: 0,
      pinned: false,
    };
    setHistory(prev => [newEntry, ...prev]);
  };

  const deleteConversation = (id: string) => {
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  const togglePin = (id: string) => {
    setHistory(prev => prev.map(h => h.id === id ? { ...h, pinned: !h.pinned } : h));
  };

  const handleConversationTurn = async (userMessage: string) => {
    setLoading(true);
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    try {
      const data = await fetchChat(newMessages);
      const updatedMessages = [...newMessages, { role: 'assistant', content: data.reply }];
      setMessages(updatedMessages);
      setAssistantReply(data.reply);
      setResults(data.recommendations || []);
      setConversationActive(!data.end_of_conversation);
      if (data.end_of_conversation) {
        saveConversation(userMessage, updatedMessages, data.recommendations, data.reply, { messages: newMessages }, data);
      }
      if (data.recommendations?.length > 0) {
        navigate(`/search?q=${encodeURIComponent(userMessage)}`, { replace: true });
      }
    } catch (err) {
      toast.error("AI Assistant failed to respond.");
    } finally {
      setLoading(false);
    }
  };

  // Voice search
  const startVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window)) {
      toast.error('Voice search not supported.');
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTimeout(() => {
        if (text.trim()) handleHomeSearch(text);
      }, 500);
    };
    recognition.start();
    toast.info('Listening...');
  };

  // Main search
  const performSearch = async (query: string) => {
    setLoading(true);
    setResults([]);
    setAssistantReply("");
    setHasSearched(true);
    try {
      const data = await searchAssessments(query);
      setAssistantReply(data.reply || "");
      setResults(data.recommendations || []);
      if (data.recommendations?.length > 0) {
        const msgs = [{ role: 'user', content: query }];
        saveConversation(query, msgs, data.recommendations, data.reply, { query }, data);
      }
    } catch (err) {
      toast.error("Failed to fetch recommendations.");
    } finally {
      setLoading(false);
    }
  };

  const handleHomeSearch = (query: string) => {
    // Standard push. Preserves the Home page in the Back/Forward history.
    navigate(`/search?q=${encodeURIComponent(query)}`);
    performSearch(query);
  };

  const handleRefresh = () => {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('q');
    if (query) performSearch(query);
  };

  const handleReset = () => {
    setResults([]);
    setAssistantReply("");
    setLoading(false);
    setHasSearched(false);
    setMessages([]);
    setConversationActive(false);
    navigate('/', { replace: true });
  };

  const handleRestore = (entry: any) => {
    setMessages(entry.messages);
    setResults(entry.results);
    setAssistantReply(entry.assistantReply);
    navigate(`/search?q=${encodeURIComponent(entry.query)}`, { replace: true });
  };

  const handleContinue = (entry: any) => {
    setMessages(entry.messages);
    setResults(entry.results);
    setAssistantReply(entry.assistantReply);
    setConversationActive(true);
    setIsHistoryOpen(false);
  };

  const handleViewJSON = (id: string) => {
    setSelectedHistoryId(id);
    setIsJSONViewerOpen(true);
  };

  const handleViewTimeline = (id: string) => {
    setSelectedHistoryId(id);
    setIsTimelineOpen(true);
  };

  return (
    <div className="relative">
      <Toaster position="top-right" theme="dark" />
      
      <CommandPalette open={isCommandPaletteOpen} setOpen={setIsCommandPaletteOpen} history={history} onRestore={handleRestore} />
      <HistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        history={history} 
        onRestore={handleRestore}
        onContinue={handleContinue}
        onDelete={deleteConversation}
        onTogglePin={togglePin}
        onViewJSON={() => { setSelectedHistoryId(selectedHistoryId); setIsJSONViewerOpen(true); }}
        onViewTimeline={() => { setSelectedHistoryId(selectedHistoryId); setIsTimelineOpen(true); }}
      />
      <JSONViewerModal isOpen={isJSONViewerOpen} onClose={() => setIsJSONViewerOpen(false)} history={history} currentId={selectedHistoryId} />
      <ConversationTimeline isOpen={isTimelineOpen} onClose={() => setIsTimelineOpen(false)} history={history} currentId={selectedHistoryId} />
      <AppsMenu isOpen={isAppsOpen} onClose={() => setIsAppsOpen(false)} />
      <ImageGallery isOpen={isGalleryOpen} onClose={() => setIsGalleryOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <InsightsModal isOpen={isInsightsOpen} onClose={() => setIsInsightsOpen(false)} />
      <APIStatusModal isOpen={isApiStatusOpen} onClose={() => setIsApiStatusOpen(false)} />
      
      {/* ℹ️ News Archive is now rendered inside BraveHeader itself (self-anchored
          popup), so there is no separate modal mounted here anymore. */}
      
      <BackgroundSelectorModal
        isOpen={isBgSelectorOpen}
        onClose={() => setIsBgSelectorOpen(false)}
        onApply={setCustomBg}
        onEnableRandomize={enableRandomize}
        currentBg={bgUrl}
        isRandomMode={mode === "random"}
      />

      <Routes>
        <Route path="/" element={
          <LandingPage 
            onSearch={handleHomeSearch}
            onReset={handleReset}
            loading={loading}
            hasSearched={hasSearched}
            results={results}
            assistantReply={assistantReply}
            onHistoryClick={() => setIsHistoryOpen(true)}
            onGalleryClick={() => setIsGalleryOpen(true)}
            onProfileClick={() => setIsProfileOpen(true)}
            onAppsClick={() => setIsAppsOpen(true)}
            onOpenBgSelector={() => setIsBgSelectorOpen(true)}
            onHealthClick={toggleArchive}         // <-- Kept for BraveHeader's prop interface
            onInsightsClick={() => setIsInsightsOpen(true)}
            onApiStatusClick={() => setIsApiStatusOpen(true)}
            onNextRandom={refresh}           // <-- Pass refresh for manual skip
            isRandomMode={mode === "random"} // <-- Pass mode flag
            bgUrl={bgUrl}                    // <-- Pass the single source of truth
            isArchiveOpen={isNewsArchiveOpen}  // <-- NEW: News Archive popup open state
            toggleArchive={toggleArchive}      // <-- NEW: News Archive popup toggle
          />
        } />
        <Route path="/search" element={
          <SearchResultsPage 
            results={results} 
            loading={loading} 
            assistantReply={assistantReply}
            onRefresh={handleRefresh}
            onHistoryClick={() => setIsHistoryOpen(true)}
            onProfileClick={() => setIsProfileOpen(true)}
          />
        } />
      </Routes>
      
      <AIAssistant 
        messages={messages} 
        onSendMessage={handleConversationTurn} 
        conversationActive={conversationActive} 
      />
    </div>
  );
}

export default App;