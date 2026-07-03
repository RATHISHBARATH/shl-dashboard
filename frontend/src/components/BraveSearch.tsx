import React, { useState } from "react";
import { Mic } from "lucide-react";

interface BraveSearchProps {
  onSearch: (query: string) => void;
  onVoiceSearch?: () => void;  // <-- NEW prop
  disabled?: boolean;
}

export default function BraveSearch({ onSearch, onVoiceSearch, disabled }: BraveSearchProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[680px] relative group">
      <div className="flex items-center bg-white rounded-full px-5 py-4 shadow-xl transition-all group-hover:shadow-2xl group-focus-within:shadow-2xl border border-gray-100">
        {/* The "S" Brand Icon */}
        <div className="w-6 h-6 bg-[#0033a0] text-white rounded-full flex items-center justify-center font-bold text-[10px] mr-3 shrink-0">
          S
        </div>
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything, find anything..."
          disabled={disabled}
          className="flex-1 bg-transparent text-gray-800 text-base outline-none placeholder-gray-400"
        />
        
        <div className="flex items-center gap-4 ml-2 shrink-0">
          {/* --- ADDED onVoiceSearch to the Mic button --- */}
          <button 
            type="button" 
            onClick={onVoiceSearch} 
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
            aria-label="Voice search"
          >
            <Mic className="w-5 h-5" />
          </button>
          
          <button 
            type="submit" 
            disabled={disabled}
            className="bg-[#0033a0] text-white text-xs font-bold rounded-full px-4 py-1.5 hover:bg-[#002a80] transition-colors disabled:opacity-50"
          >
            AI Mode
          </button>
        </div>
      </div>
    </form>
  );
}