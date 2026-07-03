import React from "react";
import { X, Clock, User, Bot } from "lucide-react";
import { format } from "date-fns";

interface ConversationTimelineProps {
  isOpen: boolean;
  onClose: () => void;
  history: any[];
  currentId: string | null;
}

export default function ConversationTimeline({ isOpen, onClose, history, currentId }: ConversationTimelineProps) {
  if (!isOpen) return null;

  const conversation = history.find((h) => h.id === currentId);
  if (!conversation || !conversation.messages) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#1e293b] border border-white/10 rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h2 className="text-white text-lg font-semibold">Conversation Timeline</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {conversation.messages.map((msg: any, idx: number) => (
            <div key={idx} className="flex gap-3 p-3 bg-black/20 rounded-lg border border-white/5">
              <div className="mt-1">
                {msg.role === "user" ? <User className="w-4 h-4 text-blue-400" /> : <Bot className="w-4 h-4 text-emerald-400" />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-white/70">{msg.role === "user" ? "User" : "Assistant"}</span>
                  <span className="text-[10px] text-white/40">{format(new Date(conversation.timestamp.getTime() + idx * 1000), "HH:mm:ss")}</span>
                </div>
                <p className="text-white/90 text-sm mt-1 leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
          <div className="text-[10px] text-white/40 text-right mt-2 border-t border-white/5 pt-2">
            Total turns: {conversation.turnCount} | Latency: {conversation.durationMs}ms
          </div>
        </div>
      </div>
    </div>
  );
}