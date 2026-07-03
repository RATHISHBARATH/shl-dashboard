import React, { useEffect } from "react";
import { JsonView, allExpanded, darkStyles } from "react-json-view-lite";
import { X, Copy, Download } from "lucide-react";
import { toast } from "sonner";
import "react-json-view-lite/dist/index.css";

interface Conversation {
  id: string;
  requestPayload?: any;
  responseData?: any;
  [key: string]: any;
}

interface JSONViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: Conversation[];
  currentId: string | null;
}

export default function JSONViewerModal({
  isOpen,
  onClose,
  history,
  currentId,
}: JSONViewerModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const conversation = history.find((h) => h.id === currentId);
  if (!conversation) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <div className="bg-[#1e293b] border border-white/10 rounded-xl shadow-2xl w-full max-w-lg p-6 text-center">
          <p className="text-white/70">No conversation selected.</p>
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-[#0033a0] text-white rounded-lg hover:bg-[#002a80] transition"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const handleCopy = (data: any) => {
    const jsonStr = JSON.stringify(data, null, 2);
    navigator.clipboard.writeText(jsonStr);
    toast.success("JSON copied to clipboard!");
  };

  const handleDownload = (data: any, filename: string) => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("JSON downloaded!");
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#1e293b] border border-white/10 rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h2 className="text-white text-lg font-semibold">JSON Viewer</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleCopy(conversation)}
              className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition"
              title="Copy JSON"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                handleDownload(
                  conversation,
                  `conversation_${conversation.id}.json`
                )
              }
              className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition"
              title="Download JSON"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 bg-[#0f172a] text-sm">
          <div className="mb-4">
            <h3 className="text-xs uppercase text-white/50 font-bold mb-2">
              Request Payload
            </h3>
            <JsonView
              data={conversation.requestPayload || {}}
              shouldExpandNode={allExpanded}
              style={darkStyles}
            />
          </div>
          <div>
            <h3 className="text-xs uppercase text-white/50 font-bold mb-2">
              Response Data
            </h3>
            <JsonView
              data={conversation.responseData || {}}
              shouldExpandNode={allExpanded}
              style={darkStyles}
            />
          </div>
        </div>
      </div>
    </div>
  );
}