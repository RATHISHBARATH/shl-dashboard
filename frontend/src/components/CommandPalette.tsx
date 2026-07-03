import React from "react";
import { Command } from "cmdk";

export default function CommandPalette({ open, setOpen, history, onRestore }: any) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-start justify-center pt-20">
      <Command className="bg-[#1e293b] rounded-xl shadow-2xl w-full max-w-xl overflow-hidden border border-white/10 text-white">
        <Command.Input placeholder="Type a command or search conversations..." className="p-4 bg-transparent border-b border-white/10 outline-none w-full text-sm placeholder:text-white/40" />
        <Command.List className="p-2 max-h-80 overflow-y-auto">
          <Command.Empty className="py-4 text-center text-white/40 text-sm">No results found.</Command.Empty>
          {history.map((conv: any) => (
            <Command.Item key={conv.id} onSelect={() => { onRestore(conv); setOpen(false); }} className="p-2 rounded bg-black/20 hover:bg-white/10 cursor-pointer flex justify-between items-center">
              <span>{conv.query}</span>
              <span className="text-xs text-white/40">{conv.timestamp.toLocaleDateString()}</span>
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </div>
  );
}