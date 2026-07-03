import React, { useState, useEffect, useRef } from "react";
import { Globe, X, ChevronRight } from "lucide-react";

// Pre-defined timezones list (common global locations)
const TIMEZONES = [
  { label: "Local Time", value: "local" },
  { label: "UTC", value: "UTC" },
  { label: "New York", value: "America/New_York" },
  { label: "Los Angeles", value: "America/Los_Angeles" },
  { label: "Toronto", value: "America/Toronto" },
  { label: "London", value: "Europe/London" },
  { label: "Paris", value: "Europe/Paris" },
  { label: "Berlin", value: "Europe/Berlin" },
  { label: "Dubai", value: "Asia/Dubai" },
  { label: "Mumbai", value: "Asia/Kolkata" },
  { label: "Singapore", value: "Asia/Singapore" },
  { label: "Tokyo", value: "Asia/Tokyo" },
  { label: "Sydney", value: "Australia/Sydney" },
];

export default function DigitalClock() {
  const [timezone, setTimezone] = useState<string>(() => {
    // Restore saved timezone from localStorage
    const saved = localStorage.getItem("shl_clock_timezone");
    return saved || "local";
  });
  const [currentTime, setCurrentTime] = useState<string>("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  // Format time based on selected timezone
  const formatTime = (tz: string) => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // 24-hour format
    };
    if (tz && tz !== "local") {
      options.timeZone = tz;
    }
    return new Intl.DateTimeFormat("en-GB", options).format(now);
  };

  // Clock logic
  useEffect(() => {
    const updateClock = () => {
      setCurrentTime((prev) => {
        const newTime = formatTime(timezone);
        // Only update state if the minute actually changed (prevents unnecessary re-renders)
        if (prev !== newTime) return newTime;
        return prev;
      });
    };

    // Initial set
    updateClock();

    // Set interval to check every second (but state only updates on minute change)
    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, [timezone]);

  // Persist timezone selection to localStorage
  useEffect(() => {
    localStorage.setItem("shl_clock_timezone", timezone);
  }, [timezone]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter timezones based on search query
  const filteredZones = TIMEZONES.filter((tz) =>
    tz.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative flex items-center justify-center gap-2 select-none z-10">
      {/* --- Clock Display --- */}
      <div 
        key={currentTime} // Forces a re-render on minute change
        className="text-[80px] sm:text-[100px] md:text-[120px] font-black tracking-tighter leading-none text-white/90 drop-shadow-2xl transition-opacity duration-500"
      >
        {currentTime}
      </div>

      {/* --- Time Zone Toggle Button --- */}
      <button
        onClick={() => setIsMenuOpen((prev) => !prev)}
        className="text-white/30 hover:text-white/80 transition-colors p-2 rounded-full hover:bg-white/10 relative top-[-10px] sm:top-[-14px] md:top-[-20px]"
        aria-label="Change time zone"
        title="Change Time Zone"
      >
        <Globe className="w-4 h-4 sm:w-5 h-5" />
      </button>

      {/* --- Time Zone Popover / Modal --- */}
      {isMenuOpen && (
        <div
          ref={menuRef}
          className="absolute top-16 md:top-24 right-0 z-50 bg-[#202124] border border-white/10 rounded-xl shadow-2xl w-56 p-2 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[10px] text-white/50 uppercase tracking-wider font-semibold">
              Select Time Zone
            </span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-white/40 hover:text-white/80 transition"
              aria-label="Close time zone menu"
            >
              <X className="w-3 h-3" />
            </button>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search city..."
            className="w-full bg-black/40 text-white text-xs px-2 py-1.5 rounded border border-white/10 outline-none focus:border-[#0033a0] mb-2 transition placeholder:text-white/30"
            aria-label="Search for a city"
          />

          <div className="max-h-48 overflow-y-auto space-y-0.5 custom-scrollbar pr-1">
            {filteredZones.map((tz) => (
              <button
                key={tz.value}
                onClick={() => {
                  setTimezone(tz.value);
                  setIsMenuOpen(false);
                  setSearchQuery("");
                }}
                className={`w-full flex items-center justify-between text-left px-2 py-1.5 rounded text-xs transition ${
                  timezone === tz.value
                    ? "bg-[#0033a0]/30 text-[#8ab4f8]"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{tz.label}</span>
                {timezone === tz.value && (
                  <ChevronRight className="w-3 h-3 text-[#8ab4f8]" />
                )}
              </button>
            ))}
            {filteredZones.length === 0 && (
              <div className="text-center py-2 text-white/30 text-xs">
                No city found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}