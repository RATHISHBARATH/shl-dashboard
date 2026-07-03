import React, { useState, useEffect } from "react";
import { X, CheckCircle, XCircle, Activity, RefreshCw, Clock, Server, Database, Cpu, Zap } from "lucide-react";
import { toast } from "sonner";

interface APIStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function APIStatusModal({ isOpen, onClose }: APIStatusModalProps) {
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [statsStatus, setStatsStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Auto-refresh every 10 seconds while the modal is open
  useEffect(() => {
    if (isOpen) {
      fetchStatus();
      const interval = setInterval(fetchStatus, 10000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const baseUrl = "http://localhost:8000"; // Or use your API_BASE constant
      
      // Check Health Endpoint
      const healthRes = await fetch(`${baseUrl}/health`);
      const healthData = healthRes.ok ? await healthRes.json() : { status: "unhealthy" };
      setHealthStatus({ ok: healthRes.ok, data: healthData, status: healthRes.status });

      // Check Stats Endpoint
      const statsRes = await fetch(`${baseUrl}/stats`);
      const statsData = statsRes.ok ? await statsRes.json() : { total_searches: 0 };
      setStatsStatus({ ok: statsRes.ok, data: statsData, status: statsRes.status });

    } catch (err) {
      toast.error("Failed to fetch API status.");
      setHealthStatus({ ok: false, data: { status: "unreachable" } });
      setStatsStatus({ ok: false, data: { total_searches: 0 } });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-3xl w-full shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#8ab4f8]" /> System Status
          </h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchStatus} 
              className="text-white/60 hover:text-white transition p-1 rounded-full hover:bg-white/5"
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
          </div>
        </div>

        {loading && !healthStatus ? (
          <div className="flex justify-center py-8 text-white/60">Refreshing metrics...</div>
        ) : (
          <div className="space-y-6">
            
            {/* 1. Health & Backend Status */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatusCard 
                title="API Endpoint" 
                status={healthStatus?.ok ? "OK" : "Error"} 
                isOk={healthStatus?.ok}
              />
              <StatusCard 
                title="LLM Provider" 
                status={healthStatus?.data?.llm_service === "ok" ? "Connected" : "Down"} 
                isOk={healthStatus?.data?.llm_service === "ok"}
              />
              <StatusCard 
                title="Retrieval Engine" 
                status={healthStatus?.data?.retrieval_service === "ok" ? "OK" : "Down"} 
                isOk={healthStatus?.data?.retrieval_service === "ok"}
              />
              <StatusCard 
                title="Vector Index" 
                status={healthStatus?.data?.vector_index_status === "ok" ? "OK" : "Down"} 
                isOk={healthStatus?.data?.vector_index_status === "ok"}
              />
            </div>

            {/* 2. Real-time Performance Metrics */}
            <div className="bg-black/20 rounded-lg p-4 border border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricItem label="Uptime" value={healthStatus?.data?.uptime || "0s"} icon={<Clock className="w-4 h-4" />} />
              <MetricItem label="Avg Response" value={`${statsStatus?.data?.avg_response_time_ms || 0} ms`} icon={<Zap className="w-4 h-4" />} />
              <MetricItem label="Total Searches" value={statsStatus?.data?.total_searches || 0} icon={<Database className="w-4 h-4" />} />
              <MetricItem label="Version" value={healthStatus?.data?.application_version || "N/A"} icon={<Server className="w-4 h-4" />} />
            </div>

            {/* 3. Application Analytics */}
            <div className="bg-black/20 rounded-lg p-4 border border-white/5">
              <p className="text-sm font-medium text-white/80 mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#8ab4f8]" /> Live Analytics
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-white/70">
                {/* Top Roles */}
                <div>
                  <p className="text-white/50 mb-2">Top Roles Searched</p>
                  <div className="space-y-1">
                    {statsStatus?.data?.top_roles?.length > 0 ? (
                      statsStatus.data.top_roles.slice(0, 3).map((role: any, i: number) => (
                        <div key={i} className="flex justify-between border-b border-white/5 pb-1">
                          <span>{role.role}</span>
                          <span className="text-white/40">{role.count}x</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-white/30">No data yet</span>
                    )}
                  </div>
                </div>
                {/* Top Assessments */}
                <div>
                  <p className="text-white/50 mb-2">Top Recommended Assessments</p>
                  <div className="space-y-1">
                    {statsStatus?.data?.top_assessments?.length > 0 ? (
                      statsStatus.data.top_assessments.slice(0, 3).map((assess: any, i: number) => (
                        <div key={i} className="flex justify-between border-b border-white/5 pb-1">
                          <span>{assess.name}</span>
                          <span className="text-white/40">{assess.count}x</span>
                        </div>
                      ))
                    ) : (
                      <span className="text-white/30">No data yet</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}

// --- Subcomponents ---

const StatusCard = ({ title, status, isOk }: { title: string; status: string; isOk?: boolean }) => (
  <div className="bg-black/20 rounded-lg p-3 border border-white/5 flex flex-col items-center justify-center text-center">
    <p className="text-[10px] text-white/50 mb-1 uppercase tracking-wide">{title}</p>
    <div className="flex items-center gap-2">
      {isOk ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <XCircle className="w-3.5 h-3.5 text-red-400" />}
      <span className={`text-xs font-semibold ${isOk ? 'text-emerald-400' : 'text-red-400'}`}>{status}</span>
    </div>
  </div>
);

const MetricItem = ({ label, value, icon }: { label: string; value: string | number; icon: React.ReactNode }) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center gap-2 text-white/50 text-[10px] uppercase tracking-wider">
      {icon} {label}
    </div>
    <div className="text-white font-mono text-sm font-medium">{value}</div>
  </div>
);