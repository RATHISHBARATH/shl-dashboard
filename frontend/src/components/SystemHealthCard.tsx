import { useState, useEffect } from "react";

export default function SystemHealthCard() {
  const [health, setHealth] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = async () => {
    try {
      const res = await fetch("http://localhost:8000/health");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setHealth(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Failed to fetch health");
      setHealth(null);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2">
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Health</h4>
        <div className="text-red-400 text-sm">{error}</div>
      </div>
    );
  }

  if (!health) {
    return (
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2">
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Health</h4>
        <div className="text-white/60 text-sm animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2">
      <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Health</h4>
      <div className="flex flex-col gap-1 text-xs text-white/70">
        <div className="flex justify-between">
          <span>Backend</span>
          <span className={health.status === "ok" ? "text-green-400" : "text-red-400"}>
            {health.status === "ok" ? "Online" : "Offline"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>API</span>
          <span className={health.api === "available" ? "text-green-400" : "text-red-400"}>
            {health.api === "available" ? "OK" : "Down"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Retrieval Engine</span>
          <span className={health.retrieval_service === "ok" ? "text-green-400" : "text-red-400"}>
            {health.retrieval_service === "ok" ? "Ready" : "Loading"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>LLM Service</span>
          <span className={health.llm_service === "ok" ? "text-green-400" : "text-red-400"}>
            {health.llm_service === "ok" ? "Online" : "Offline"}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Vector Index</span>
          <span className={health.vector_index_status === "ok" ? "text-green-400" : "text-red-400"}>
            {health.vector_index_status === "ok" ? "Ready" : "Loading"}
          </span>
        </div>
        <div className="flex justify-between border-t border-white/5 pt-1 mt-1">
          <span>Uptime</span>
          <span>{health.uptime || "N/A"}</span>
        </div>
        <div className="flex justify-between">
          <span>Last Check</span>
          <span>{health.last_successful_check ? new Date(health.last_successful_check).toLocaleTimeString() : "N/A"}</span>
        </div>
        <div className="flex justify-between">
          <span>Version</span>
          <span>{health.application_version || "N/A"}</span>
        </div>
      </div>
    </div>
  );
}