import React from "react";
import { ShieldCheck, Zap, Info } from "lucide-react";

interface BraveWidgetsProps {
  stats?: {
    totalSearches: number;
    topSkill: string;
  };
  systemStatus?: {
    status: string;
    details?: string;
  };
  aiInsights?: {
    catalogLoaded: boolean;
    retrievalReady: boolean;
  };
  onHealthCheck: () => void;
  onStartNewChat: () => void;
}

export default function BraveWidgets({
  stats,
  systemStatus,
  aiInsights,
  onHealthCheck,
  onStartNewChat,
}: BraveWidgetsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-[900px] mt-12">
      {/* Stats Widget */}
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2 hover:bg-black/50 transition cursor-pointer">
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">Stats</h4>
        <div className="flex gap-6 mt-1">
          <div>
            <p className="text-xl font-bold text-white">{stats?.totalSearches ?? 0}</p>
            <p className="text-[10px] text-white/60">Total Searches</p>
          </div>
          <div>
            <p className="text-xl font-bold text-white">{stats?.topSkill ?? "N/A"}</p>
            <p className="text-[10px] text-white/60">Top Skill</p>
          </div>
        </div>
      </div>

      {/* System Status Widget */}
      <div
        onClick={onHealthCheck}
        className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col items-start gap-2 hover:bg-black/50 transition cursor-pointer"
      >
        <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">System Status</h4>
        <p className="text-sm text-white/80 mt-1">
          {systemStatus?.status ?? "Loading..."}
        </p>
        <button className="mt-2 bg-white/10 hover:bg-white/20 text-white text-xs px-4 py-1.5 rounded-full transition border border-white/20">
          Check Health
        </button>
      </div>

      {/* AI Insights Widget */}
      <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-xl p-5 flex flex-col gap-2 hover:bg-black/50 transition cursor-pointer">
        <div className="flex justify-between items-center">
          <h4 className="text-white/50 text-xs font-bold uppercase tracking-wider">AI Insights</h4>
          <span className="bg-[#0033a0] text-white text-[8px] px-2 py-0.5 rounded-full">Active</span>
        </div>
        <div className="flex flex-col gap-1 mt-1">
          <div className="flex items-center gap-2 text-white/80 text-xs">
            {aiInsights?.catalogLoaded ? (
              <ShieldCheck className="w-3 h-3 text-green-400" />
            ) : (
              <Info className="w-3 h-3 text-yellow-400" />
            )}
            <span>Catalog {aiInsights?.catalogLoaded ? "loaded" : "loading..."}</span>
          </div>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            {aiInsights?.retrievalReady ? (
              <Zap className="w-3 h-3 text-yellow-400" />
            ) : (
              <Info className="w-3 h-3 text-gray-400" />
            )}
            <span>Retrieval {aiInsights?.retrievalReady ? "ready" : "initializing..."}</span>
          </div>
        </div>
        <button
          onClick={onStartNewChat}
          className="mt-2 w-full bg-[#0033a0] text-white text-xs py-2 rounded-full hover:bg-[#002a80] transition"
        >
          Start New Chat
        </button>
      </div>
    </div>
  );
}