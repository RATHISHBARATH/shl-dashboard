import React from "react";
import { X } from "lucide-react";

interface ImageGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageGallery({ isOpen, onClose }: ImageGalleryProps) {
  if (!isOpen) return null;

  const images = [
    "https://images.unsplash.com/photo-1552664688-cf412ec27db2?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-lg p-4" onClick={onClose}>
      <div className="relative bg-[#202124] border border-white/10 rounded-2xl max-w-4xl w-full h-[80vh] overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">SHL Visual Assets</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
        </div>
        <div className="overflow-y-auto h-full p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((url, idx) => (
            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-white/10 group">
              <img src={url} alt={`SHL Asset ${idx+1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-white text-xs">Asset #{idx+1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}