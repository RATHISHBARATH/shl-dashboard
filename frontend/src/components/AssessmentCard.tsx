import React from "react";
import { ExternalLink, Tag, Clock, Monitor, CheckCircle, Award, Users, Zap } from "lucide-react";

interface AssessmentCardProps {
  data: {
    name: string;
    url: string;
    test_type: string;
    duration?: string;
    adaptive?: string;
    remote?: string;
    description?: string;
    keys?: string[];
    match_score?: number;
    reason?: string;
    matching_skills?: string[];
    required_skills?: string[];
    experience_level_alignment?: string;
    seniority_alignment?: string;
  };
}

export default function AssessmentCard({ data }: AssessmentCardProps) {
  const score = data.match_score || 0;
  const scoreColor = score >= 80 ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" 
                   : score >= 50 ? "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" 
                   : "text-gray-400 border-gray-500/30 bg-gray-500/10";

  return (
    <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-lg p-5 hover:border-white/30 transition-all duration-200 flex flex-col gap-3 relative">
      {/* --- Match Score Badge --- */}
      <div className="absolute top-3 right-3">
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${scoreColor}`}>
          <Zap className="w-3 h-3" /> {score}% Match
        </div>
      </div>

      <div className="flex justify-between items-start pr-20">
        <h3 className="text-white font-semibold text-lg">{data.name}</h3>
        <span className="px-2 py-1 bg-blue-600/30 text-blue-300 text-xs rounded border border-blue-500/30">{data.test_type}</span>
      </div>
      
      {data.description && (
        <p className="text-white/70 text-sm line-clamp-2">{data.description}</p>
      )}

      {/* --- Match Reason --- */}
      {data.reason && (
        <div className="flex items-start gap-2 text-xs text-white/70 bg-white/5 p-2 rounded border border-white/5">
          <Award className="w-4 h-4 text-[#8ab4f8] shrink-0 mt-0.5" />
          <span>{data.reason}</span>
        </div>
      )}
      
      {/* --- Quick Metrics --- */}
      <div className="flex flex-wrap gap-3 mt-1 text-xs text-white/60">
        {data.duration && <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {data.duration}</div>}
        {data.adaptive && <div className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Adaptive: {data.adaptive}</div>}
        {data.remote && <div className="flex items-center gap-1"><Monitor className="w-3 h-3" /> Remote: {data.remote}</div>}
        {data.seniority_alignment && <div className="flex items-center gap-1"><Users className="w-3 h-3" /> Seniority: {data.seniority_alignment}</div>}
      </div>

      {/* --- Skills & Categories --- */}
      <div className="flex flex-wrap gap-1 mt-1 border-t border-white/5 pt-2">
        <div className="w-full text-[10px] text-white/40 mb-1">Skills Measured</div>
        {data.keys && data.keys.map((key, i) => (
          <span key={i} className="px-2 py-0.5 bg-white/10 rounded text-[10px] text-white/60 border border-white/5 flex items-center gap-1">
            <Tag className="w-3 h-3" /> {key}
          </span>
        ))}
        {data.matching_skills && data.matching_skills.length > 0 && (
          <div className="w-full text-[10px] text-[#8ab4f8] mt-1">
            <span className="font-medium">Matched Skills: </span>
            {data.matching_skills.join(", ")}
          </div>
        )}
      </div>

      <a href={data.url} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm w-fit transition">
        View Assessment <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  );
}