import React, { useRef } from 'react';
import { History, Image, User, LayoutGrid, RefreshCw, Activity, BarChart3, Server, Shuffle } from 'lucide-react';
import NewsArchivePopup from './NewsArchivePopup';

interface BraveHeaderProps {
  onHistoryClick: () => void;
  onGalleryClick: () => void;
  onProfileClick: () => void;
  onAppsClick: () => void;
  onOpenBgSelector: () => void;
  onHomeClick: () => void;
  onHealthClick: () => void; // now opens News Archive popup
  onInsightsClick: () => void;
  onApiStatusClick: () => void;
  onNextRandom?: () => void;
  isRandomMode?: boolean;
  isArchiveOpen: boolean;
  toggleArchive: () => void;
}

export default function BraveHeader({
  onHistoryClick,
  onGalleryClick,
  onProfileClick,
  onAppsClick,
  onOpenBgSelector,
  onHomeClick,
  onHealthClick,
  onInsightsClick,
  onApiStatusClick,
  onNextRandom,
  isRandomMode,
  isArchiveOpen,
  toggleArchive,
}: BraveHeaderProps) {
  const archiveButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 py-5 z-20">
      <button
        onClick={onHomeClick}
        className="bg-white/10 backdrop-blur-md p-2 rounded-lg border border-white/20 hover:bg-white/20 transition cursor-pointer flex items-center gap-2"
      >
        <span className="font-bold text-white text-lg tracking-tight">SHL</span>
      </button>

      <div className="flex items-center gap-4 text-white/80">
        <button onClick={onHistoryClick} className="hover:text-white transition" title="Search History">
          <History className="w-5 h-5" />
        </button>
        <button onClick={onInsightsClick} className="hover:text-white transition" title="AI Insights">
          <BarChart3 className="w-5 h-5" />
        </button>

        {/* ⬇️ CHANGE: Wrap the Activity button in a relative div for the popup dropdown */}
        <div className="relative">
          <button
            ref={archiveButtonRef}
            onClick={toggleArchive}
            className="hover:text-white transition"
            title="News Archive"
          >
            <Activity className="w-5 h-5" />
          </button>
          {/* News Archive Popup anchored to the Activity button */}
          <NewsArchivePopup
            isOpen={isArchiveOpen}
            onClose={toggleArchive}
            anchorRef={archiveButtonRef}
          />
        </div>
        {/* ⬆️ END OF CHANGE */}

        <button onClick={onApiStatusClick} className="hover:text-white transition" title="API Status">
          <Server className="w-5 h-5" />
        </button>
        <button onClick={onGalleryClick} className="hover:text-white transition" title="SHL Image Gallery">
          <Image className="w-5 h-5" />
        </button>

        {isRandomMode && (
          <button onClick={onNextRandom} className="hover:text-white transition" title="Next Random Wallpaper">
            <Shuffle className="w-5 h-5" />
          </button>
        )}

        <button onClick={onOpenBgSelector} className="hover:text-white transition" title="Change Background">
          <RefreshCw className="w-5 h-5" />
        </button>
        <button onClick={onProfileClick} className="hover:text-white transition" title="Developer Profile">
          <User className="w-5 h-5" />
        </button>
        <button onClick={onAppsClick} className="hover:text-white transition" title="Applications">
          <LayoutGrid className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}