import React from "react";
import { MessageSquare, History, BarChart3 } from "lucide-react";

interface BraveShortcutsProps {
  onHistoryClick?: () => void;
  onInsightsClick?: () => void;
}

export default function BraveShortcuts({ onHistoryClick, onInsightsClick }: BraveShortcutsProps) {
  const shortcuts = [
    { 
      name: "Chat", 
      icon: MessageSquare, 
      onClick: () => window.location.href = "/" 
    },
    { 
      name: "History", 
      icon: History, 
      onClick: () => {
        if (onHistoryClick) onHistoryClick();
        else console.log("History clicked");
      }
    },
    { 
      name: "Analytics", 
      icon: BarChart3, 
      onClick: () => {
        if (onInsightsClick) onInsightsClick();
        else console.log("Analytics clicked");
      }
    },
  ];

  return (
    <div className="flex gap-5 mb-5">
      {shortcuts.map((item, idx) => (
        <div
          key={idx}
          onClick={item.onClick}
          className="flex flex-col items-center gap-1.5 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-white/20 transition">
            <item.icon className="w-5 h-5 text-white" />
          </div>
          <span className="text-white/80 text-[10px] font-medium">{item.name}</span>
        </div>
      ))}
    </div>
  );
}