import React, { useState, useEffect } from "react";
import { X, BarChart3, TrendingUp, Clock, Activity } from "lucide-react";
import { toast } from "sonner";

interface InsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InsightsModal({ isOpen, onClose }: InsightsModalProps) {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchStats();
    }
  }, [isOpen]);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      } else {
        toast.error("Failed to load insights!");
      }
    } catch (err) {
      toast.error("Could not connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-4xl w-full shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#8ab4f8]" /> AI Insights
          </h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
        </div>

        {loading ? (
          <div className="flex justify-center py-8 text-white/60">Crunching the numbers...</div>
        ) : stats ? (
          <div className="space-y-6">
            {/* --- Top Statistics --- */}
            <div className="grid grid-cols-3 gap-4">
              <StatCard label="Total Searches" value={stats.total_searches} icon={Activity} />
              <StatCard label="Total Conversations" value={stats.total_conversations} icon={Clock} />
              <StatCard label="Avg Response Time" value={`${stats.avg_response_time_ms} ms`} icon={TrendingUp} />
            </div>

            {/* --- Top Roles & Assessments --- */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-black/20 rounded-lg p-4 border border-white/5">
                <h3 className="text-sm font-medium text-white/80 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#8ab4f8]" /> Top Roles
                </h3>
                <div className="space-y-2">
                  {stats.top_roles?.map((item: { role: string; count: number }, i: number) => (
                    <div key={i} className="flex justify-between text-xs text-white/70">
                      <span>{item.role}</span>
                      <span className="text-white/40">{item.count}</span>
                    </div>
                  ))}
                  {(!stats.top_roles || stats.top_roles.length === 0) && (
                    <span className="text-xs text-white/40">No data yet</span>
                  )}
                </div>
              </div>

              <div className="bg-black/20 rounded-lg p-4 border border-white/5">
                <h3 className="text-sm font-medium text-white/80 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#8ab4f8]" /> Top Assessments
                </h3>
                <div className="space-y-2">
                  {stats.top_assessments?.map((item: { name: string; count: number }, i: number) => (
                    <div key={i} className="flex justify-between text-xs text-white/70">
                      <span>{item.name}</span>
                      <span className="text-white/40">{item.count}</span>
                    </div>
                  ))}
                  {(!stats.top_assessments || stats.top_assessments.length === 0) && (
                    <span className="text-xs text-white/40">No data yet</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-white/50 py-8">No insights available yet. Run a search!</div>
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