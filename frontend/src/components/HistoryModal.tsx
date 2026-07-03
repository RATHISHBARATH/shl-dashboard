import React from "react";
import { 
  X, Pin, PinOff, Trash2, RotateCcw, Code2, Clock, 
  FileJson, FileText, Download 
} from "lucide-react";
import { format } from "date-fns";
import { exportJSON, exportMarkdown, exportPDF } from "../utils/export";

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: any[];
  onRestore: (entry: any) => void;
  onContinue: (entry: any) => void;   // <-- NEW
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onViewJSON: () => void;
  onViewTimeline: () => void;
}

export default function HistoryModal({ 
  isOpen, 
  onClose, 
  history, 
  onRestore, 
  onContinue,          // <-- NEW
  onDelete, 
  onTogglePin, 
  onViewJSON, 
  onViewTimeline 
}: HistoryModalProps) {
  if (!isOpen) return null;

  // Sort: Pinned first, then most recent
  const sortedHistory = [...history].sort((a, b) => 
    (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md" onClick={onClose}>
      <div 
        className="bg-[#202124] border border-white/10 rounded-xl w-full max-w-4xl max-h-[85vh] shadow-2xl flex flex-col" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* --- Header --- */}
        <div className="flex justify-between items-center p-4 border-b border-white/10 shrink-0">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" /> Search History
          </h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
        </div>
        
        {/* --- History List --- */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {sortedHistory.length === 0 ? (
            <p className="text-white/50 text-center mt-10 text-sm">No search history yet.</p>
          ) : (
            sortedHistory.map((entry: any, index: number) => (
              <div 
                key={entry.id || index} 
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition flex flex-col gap-2"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {entry.pinned && <Pin className="w-3 h-3 text-yellow-400" />}
                      <p className="text-white font-medium text-sm truncate max-w-sm">
                        {entry.messages[0]?.content || "Unknown Query"}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-[10px] text-white/40">
                      <span>{format(new Date(entry.timestamp), "PPpp")}</span>
                      <span>{entry.turnCount || entry.messages.length} turns</span>
                      <span>{entry.durationMs || 0}ms</span>
                      <span className="text-green-400">{entry.status || "Success"}</span>
                    </div>
                  </div>
                </div>
                
                {/* --- Action Buttons --- */}
                <div className="flex flex-wrap gap-2 mt-1 border-t border-white/5 pt-3">
                  {/* Restore (load results) */}
                  <button 
                    onClick={() => onRestore(entry)} 
                    className="flex items-center gap-1.5 bg-[#0033a0] text-white px-3 py-1.5 rounded-full text-xs hover:bg-[#002a80] transition"
                  >
                    <RotateCcw className="w-3 h-3" /> Restore
                  </button>

                  {/* Continue (resume conversation) - NEW */}
                  <button 
                    onClick={() => onContinue(entry)} 
                    className="flex items-center gap-1.5 bg-[#0033a0] text-white px-3 py-1.5 rounded-full text-xs hover:bg-[#002a80] transition"
                  >
                    <RotateCcw className="w-3 h-3" /> Continue
                  </button>

                  <button 
                    onClick={() => onTogglePin(entry.id)} 
                    className="flex items-center gap-1.5 bg-white/10 text-white/80 px-3 py-1.5 rounded-full text-xs hover:bg-white/20 transition"
                  >
                    {entry.pinned ? <PinOff className="w-3 h-3" /> : <Pin className="w-3 h-3" />} 
                    {entry.pinned ? "Unpin" : "Pin"}
                  </button>

                  <button 
                    onClick={() => exportJSON(entry)} 
                    className="flex items-center gap-1.5 bg-white/10 text-white/80 px-3 py-1.5 rounded-full text-xs hover:bg-white/20 transition"
                  >
                    <FileJson className="w-3 h-3" /> Export JSON
                  </button>
                  
                  <button 
                    onClick={() => exportMarkdown(entry)} 
                    className="flex items-center gap-1.5 bg-white/10 text-white/80 px-3 py-1.5 rounded-full text-xs hover:bg-white/20 transition"
                  >
                    <FileText className="w-3 h-3" /> Export MD
                  </button>

                  <button 
                    onClick={() => exportPDF(entry)} 
                    className="flex items-center gap-1.5 bg-white/10 text-white/80 px-3 py-1.5 rounded-full text-xs hover:bg-white/20 transition"
                  >
                    <Download className="w-3 h-3" /> Export PDF
                  </button>

                  <button 
                    onClick={() => onDelete(entry.id)} 
                    className="flex items-center gap-1.5 bg-red-500/20 text-red-300 px-3 py-1.5 rounded-full text-xs hover:bg-red-500/40 transition ml-auto"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* --- Footer / Advanced Actions --- */}
        <div className="p-4 border-t border-white/10 flex justify-end gap-3 shrink-0">
          <button 
            onClick={onViewTimeline} 
            className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm hover:bg-white/20 transition"
          >
            View Timeline
          </button>
          <button 
            onClick={onViewJSON} 
            className="px-4 py-2 bg-white/10 rounded-lg text-white text-sm hover:bg-white/20 transition"
          >
            Raw JSON Viewer
          </button>
        </div>
      </div>
    </div>
  );
}