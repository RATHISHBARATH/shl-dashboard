import React from "react";
import { Github, Linkedin, Globe, GraduationCap, FileText, Code, Instagram, Twitter } from "lucide-react";

interface AppsMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppsMenu({ isOpen, onClose }: AppsMenuProps) {
  if (!isOpen) return null;

  const apps = [
    { name: "GitHub", icon: Github, link: "https://github.com/RATHISHBARATH" },
    { name: "LinkedIn", icon: Linkedin, link: "https://linkedin.com/in/rathishbarath" },
    { name: "Instagram", icon: Instagram, link: "https://www.instagram.com/iam.rathishbarath/" },
    { name: "X", icon: Twitter, link: "https://x.com/RathishB" },
    { name: "College", icon: GraduationCap, link: "https://skcet.ac.in/" },
    { name: "Resume", icon: FileText, link: "#" },
    { name: "Repository", icon: Code, link: "https://github.com/RATHISHBARATH/shl-recommender" },
  ];

  return (
    <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="absolute top-20 right-4 bg-[#202124] border border-white/10 rounded-2xl p-6 w-[320px] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-4">Your SHL Ecosystem</h3>
        <div className="grid grid-cols-3 gap-4">
          {apps.map((app, idx) => (
            <a 
              key={idx} 
              href={app.link} 
              target={app.link !== "#" ? "_blank" : "_self"} 
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition">
                <app.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-white/70 text-[10px] text-center leading-tight">{app.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}