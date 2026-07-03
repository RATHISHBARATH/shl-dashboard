import { useState, useEffect } from "react";

export default function SystemStatsCard() {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost:8000/stats");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setStats(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stats");
      setStats(null);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2">
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Stats</h4>
        <div className="text-red-400 text-sm">{error}</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2">
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Stats</h4>
        <div className="text-white/60 text-sm animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2">
      <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Stats</h4>
      <div className="flex flex-col gap-1 text-xs text-white/70">
        <div className="flex justify-between">
          <span>Total Searches</span>
          <span className="text-white">{stats.total_searches || 0}</span>
        </div>
        <div className="flex justify-between">
          <span>Total Conversations</span>
          <span className="text-white">{stats.total_conversations || 0}</span>
        </div>
        <div className="flex justify-between">
          <span>Avg Response Time</span>
          <span>{stats.avg_response_time_ms ? `${stats.avg_response_time_ms} ms` : "N/A"}</span>
        </div>
        <div className="flex justify-between">
          <span>Top Role</span>
          <span className="text-white">
            {stats.top_roles && stats.top_roles.length > 0 ? stats.top_roles[0].role : "N/A"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Top Assessment</span>
          <span className="text-white">
            {stats.top_assessments && stats.top_assessments.length > 0 ? stats.top_assessments[0].name : "N/A"}
          </span>
        </div>
        <div className="flex justify-between border-t border-white/5 pt-1 mt-1">
          <span>Success Rate</span>
          <span className="text-green-400">{stats.conversation_success_rate || 0}%</span>
        </div>
      </div>
    </div>
  );
}