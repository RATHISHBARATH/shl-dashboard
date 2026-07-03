import React, { useState } from "react";
import { X, Check } from "lucide-react";

interface BackgroundSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (url: string) => void;
  onEnableRandomize: () => void;
  currentBg: string;
  isRandomMode?: boolean;
}

const PRESETS = [
  { name: "Nature", url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80" },
  { name: "City Night", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80" },
  { name: "Mountains", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80" },
  { name: "Abstract Dark", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&q=80" },
  { name: "Forest", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80" },
  { name: "Ocean", url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1920&q=80" },
];

export default function BackgroundSelectorModal({
  isOpen,
  onClose,
  onApply,
  onEnableRandomize,
  currentBg,
  isRandomMode = false,
}: BackgroundSelectorModalProps) {
  const [selectedUrl, setSelectedUrl] = useState<string>(currentBg);
  const [customUrl, setCustomUrl] = useState<string>("");

  if (!isOpen) return null;

  const handleApply = () => {
    const finalUrl = customUrl.trim() || selectedUrl;
    if (finalUrl && finalUrl !== currentBg) {
      onApply(finalUrl);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-2xl w-full shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
          <h2 className="text-lg font-bold text-white">Choose a Background</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-5 h-5" /></button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {PRESETS.map((preset) => (
            <button
              key={preset.url}
              onClick={() => { setSelectedUrl(preset.url); setCustomUrl(""); }}
              className={`relative group rounded-lg overflow-hidden aspect-video border-2 transition-all ${
                selectedUrl === preset.url ? "border-[#0033a0]" : "border-transparent hover:border-white/30"
              }`}
            >
              <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition">{preset.name}</span>
              </div>
              {selectedUrl === preset.url && (
                <div className="absolute top-1 right-1 bg-[#0033a0] rounded-full p-0.5">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mb-4">
          <label className="text-xs text-white/60 block mb-1">Custom Image URL</label>
          <input
            type="text"
            value={customUrl}
            onChange={(e) => { setCustomUrl(e.target.value); setSelectedUrl(""); }}
            placeholder="https://example.com/image.jpg"
            className="w-full bg-black/40 text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0033a0]"
          />
        </div>

        <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
          <button
            onClick={() => {
              onEnableRandomize();
              onClose();
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              isRandomMode
                ? "bg-[#0033a0] text-white"
                : "bg-white/10 text-white/80 hover:bg-white/20"
            }`}
          >
            {isRandomMode ? "Randomizing..." : "Randomize"}
          </button>
          <button onClick={onClose} className="px-4 py-2 text-white/70 hover:text-white transition text-sm">Cancel</button>
          <button onClick={handleApply} className="px-6 py-2 bg-[#0033a0] text-white rounded-lg hover:bg-[#002a80] transition text-sm font-medium">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}