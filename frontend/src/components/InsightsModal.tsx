import React, { useState, useEffect } from "react";
import { X, BarChart3, TrendingUp, Clock, Activity, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface InsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InsightsModal({ isOpen, onClose }: InsightsModalProps) {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:8000/stats");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} - ${res.statusText}`);
      }
      const data = await res.json();
      console.log(" Stats response:", data); 
      setStats(data);
    } catch (err: any) {
      console.error(" Stats fetch error:", err);
      setError(err.message || "Could not connect to backend.");
      toast.error("Failed to load insights!");
    } finally {
      setLoading(false);
    }
  };

  // Auto-refresh every 10 seconds while open
  useEffect(() => {
    if (isOpen) {
      fetchStats();
      const interval = setInterval(fetchStats, 10000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // --- Helper to safely extract counts ---
  const safeTotal = (val: any) => (typeof val === 'number' ? val : 0);
  const safeArray = (val: any) => Array.isArray(val) ? val : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-4xl w-full shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#8ab4f8]" /> AI Insights
          </h2>
          <div className="flex items-center gap-3">
            <button 
              onClick={fetchStats} 
              className="text-white/60 hover:text-white transition p-1 rounded-full hover:bg-white/5"
              disabled={loading}
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
          </div>
        </div>

        {loading && !stats ? (
          <div className="flex justify-center py-8 text-white/60">Loading analytics...</div>
        ) : error ? (
          <div className="text-center text-red-400 py-8">
            <p>Error loading insights: {error}</p>
            <p className="text-sm text-white/50 mt-2">Please check the backend is running.</p>
          </div>
        ) : stats ? (
          <div className="space-y-6">
            {/* --- Top Metrics --- */}
            <div className="grid grid-cols-3 gap-4">
              <StatCard label="Total Searches" value={safeTotal(stats.total_searches)} icon={Activity} />
              <StatCard label="Total Conversations" value={safeTotal(stats.total_conversations)} icon={Clock} />
              <StatCard label="Avg Response" value={`${safeTotal(stats.avg_response_time_ms)} ms`} icon={TrendingUp} />
            </div>

            {/* --- Top Roles & Assessments --- */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black/20 rounded-lg p-4 border border-white/5">
                <h3 className="text-sm font-medium text-white/80 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#8ab4f8]" /> Top Roles
                </h3>
                <div className="space-y-2">
                  {safeArray(stats.top_roles).map((item: any, i: number) => (
                    <div key={i} className="flex justify-between text-xs text-white/70">
                      <span>{item.role || 'Unknown'}</span>
                      <span className="text-white/40">{item.count || 0}</span>
                    </div>
                  ))}
                  {safeArray(stats.top_roles).length === 0 && (
                    <span className="text-xs text-white/40">No roles yet</span>
                  )}
                </div>
              </div>

              <div className="bg-black/20 rounded-lg p-4 border border-white/5">
                <h3 className="text-sm font-medium text-white/80 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#8ab4f8]" /> Top Assessments
                </h3>
                <div className="space-y-2">
                  {safeArray(stats.top_assessments).map((item: any, i: number) => (
                    <div key={i} className="flex justify-between text-xs text-white/70">
                      <span>{item.name || 'Unknown'}</span>
                      <span className="text-white/40">{item.count || 0}</span>
                    </div>
                  ))}
                  {safeArray(stats.top_assessments).length === 0 && (
                    <span className="text-xs text-white/40">No assessments yet</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-white/50 py-8">
            No insights available yet. Run a search and then refresh.
          </div>
        )}
      </div>
    </div>
  );
}

const StatCard = ({ label, value, icon: Icon }: { label: string; value: string | number; icon: any }) => (
  <div className="bg-black/20 rounded-lg p-4 border border-white/5 text-center">
    <div className="flex justify-center mb-2"><Icon className="w-5 h-5 text-[#8ab4f8]" /></div>
    <p className="text-lg font-bold text-white">{value}</p>
    <p className="text-[10px] text-white/40">{label}</p>
  </div>
);