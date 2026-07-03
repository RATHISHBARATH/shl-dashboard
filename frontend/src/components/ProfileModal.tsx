import React from "react";
import { X, Github, Linkedin, Mail, GraduationCap, Briefcase, Code, BookOpen, Award, Download, User, Phone } from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  if (!isOpen) return null;

  const skills = {
    "Programming Languages": ["Python", "Java", "JavaScript", "TypeScript", "C"],
    "Backend Development": ["FastAPI", "Flask", "Node.js", "Express"],
    "Frontend Development": ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    "Databases": ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
    "APIs": ["RESTful APIs", "GraphQL", "WebSockets"],
    "AI/ML": ["Machine Learning", "Deep Learning", "NLP", "LLMs", "RAG"],
    "Cloud & DevOps": ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD"],
    "Version Control": ["Git", "GitHub", "GitLab"],
    "Testing": ["pytest", "Jest", "Playwright", "Vitest"],
    "Development Tools": ["VS Code", "Postman", "Jupyter", "PyCharm"]
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-[#202124] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-[#202124] z-10 p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <User className="w-6 h-6 text-[#8ab4f8]" /> Developer Profile
          </h2>
          <button onClick={onClose} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
        </div>

        <div className="p-6 space-y-8">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#0033a0] to-[#8ab4f8] p-1 flex-shrink-0 relative">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#202124]">
                <img 
                  src="/profile.jpg" 
                  alt="Profile" 
                  className="w-full h-full object-cover" 
                  onError={(e) => { 
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const placeholder = target.parentElement;
                    if (placeholder) {
                      const fallback = document.createElement('div');
                      fallback.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0033a0] to-[#8ab4f8]';
                      fallback.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
                      placeholder.appendChild(fallback);
                    }
                  }} 
                />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white">Rathishbarath</h1>
              <p className="text-[#8ab4f8] text-sm mt-1">AI & Full Stack Developer</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-3">
                <a href="mailto:rathishbarathjobs@gmail.com" className="flex items-center gap-1 bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full hover:bg-white/20 transition">
                  <Mail className="w-3 h-3" /> rathishbarathjobs@gmail.com
                </a>
                <a href="tel:+916383065079" className="flex items-center gap-1 bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full hover:bg-white/20 transition">
                  <Phone className="w-3 h-3" /> 6383065079
                </a>
                <a href="https://github.com/RATHISHBARATH" target="_blank" className="flex items-center gap-1 bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full hover:bg-white/20 transition">
                  <Github className="w-3 h-3" /> GitHub
                </a>
                <a href="https://linkedin.com/in/rathishbarath" target="_blank" className="flex items-center gap-1 bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full hover:bg-white/20 transition">
                  <Linkedin className="w-3 h-3" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-[#8ab4f8]" /> About Me
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Passionate full-stack developer with a strong foundation in AI and Data Science. 
              I love building intelligent applications that solve real-world problems. 
              Currently working on AI-powered recommendation systems and conversational agents. 
              Always eager to learn new technologies and contribute to open-source projects.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
              <GraduationCap className="w-5 h-5 text-[#8ab4f8]" /> Education
            </h3>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="font-medium text-white">B.Tech in Artificial Intelligence and Data Science</p>
              <p className="text-sm text-white/60">Sri Krishna College of Engineering and Technology, Coimbatore</p>
              <p className="text-sm text-white/50">2020 – 2024</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
              <Briefcase className="w-5 h-5 text-[#8ab4f8]" /> Professional Training
            </h3>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="font-medium text-white">Besant Technologies, Bengaluru</p>
              <p className="text-sm text-white/60">6-Month Professional Training</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="bg-[#0033a0]/30 text-[#8ab4f8] text-xs px-2 py-1 rounded-full border border-[#0033a0]/20">Python</span>
                <span className="bg-[#0033a0]/30 text-[#8ab4f8] text-xs px-2 py-1 rounded-full border border-[#0033a0]/20">Java</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
              <Code className="w-5 h-5 text-[#8ab4f8]" /> Technical Skills
            </h3>
            <div className="space-y-4">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <p className="text-sm font-medium text-white/80 mb-2">{category}</p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span key={skill} className="bg-white/5 text-white/70 text-xs px-3 py-1 rounded-full border border-white/10 hover:bg-white/10 transition">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-[#8ab4f8]" /> Certifications
            </h3>
            <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex items-center justify-between">
              <div>
                <p className="font-medium text-white">AI & Machine Learning Certification</p>
                <p className="text-sm text-white/60">Coursera (In progress)</p>
              </div>
              <span className="text-[#8ab4f8] text-xs bg-[#0033a0]/20 px-3 py-1 rounded-full">~80% Complete</span>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-3">
              <a href="mailto:rathishbarathjobs@gmail.com" className="flex-1 min-w-[120px] flex items-center justify-center gap-2 bg-[#0033a0] text-white text-sm py-2 rounded-full hover:bg-[#002a80] transition">
                <Mail className="w-4 h-4" /> Contact
              </a>
              <a href="tel:+916383065079" className="flex-1 min-w-[120px] flex items-center justify-center gap-2 bg-[#0033a0] text-white text-sm py-2 rounded-full hover:bg-[#002a80] transition">
                <Phone className="w-4 h-4" /> Call
              </a>
              
              {/* 🛠️ FINAL RESUME FIX: Instant local download */}
              <a 
                href="/Rathishbarath_Resume.pdf"
                download="Rathishbarath_Resume.pdf"
                className="flex-1 min-w-[120px] flex items-center justify-center gap-2 bg-white/10 text-white/80 text-sm py-2 rounded-full hover:bg-white/20 transition border border-white/10"
              >
                <Download className="w-4 h-4" /> Resume
              </a>

              <a href="https://github.com/RATHISHBARATH" target="_blank" className="flex-1 min-w-[120px] flex items-center justify-center gap-2 bg-white/10 text-white/80 text-sm py-2 rounded-full hover:bg-white/20 transition border border-white/10">
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}