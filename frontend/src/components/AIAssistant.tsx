import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  X,
  Send,
  Search,
  Sparkles,
  Bot,
  Mic,
} from "lucide-react";

interface AIAssistantProps {
  messages: Array<{
    role: "user" | "assistant";
    content: string;
  }>;

  onSendMessage: (
    query: string
  ) => void;

  conversationActive: boolean;
}

export default function AIAssistant({
  messages,
  onSendMessage,
  conversationActive,
}: AIAssistantProps) {

  const [expanded, setExpanded] =
    useState(false);

  const [input, setInput] =
    useState("");

  const [thinking, setThinking] =
    useState(false);

  const messagesEndRef =
    useRef<HTMLDivElement>(null);

  const suggestions = [
    "Leadership assessment",
    "Python coding test",
    "Java assessment",
    "Sales hiring",
  ];

  useEffect(() => {
    if (
      expanded &&
      messagesEndRef.current
    ) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages, expanded]);

  useEffect(() => {
    if (messages.length === 0) return;

    const last =
      messages[messages.length - 1];

    setThinking(last.role === "user");
  }, [messages]);

  useEffect(() => {
    if (
      messages.length &&
      messages[messages.length - 1]
        .role === "assistant"
    ) {
      setThinking(false);
    }
  }, [messages]);

  const submit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !input.trim() ||
      !conversationActive
    )
      return;

    onSendMessage(input);

    setInput("");
  };

    return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">

      {expanded && (

        <div className="w-[380px] h-[560px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.45)] animate-in fade-in zoom-in-95 duration-300 flex flex-col">

          {/* Header */}

          <div className="relative px-5 py-4 border-b border-white/10 bg-gradient-to-r from-[#0033a0]/30 via-[#2458d3]/20 to-transparent">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                {/* Animated Avatar */}

                <div className="relative">

                  <div className="absolute inset-0 rounded-full bg-[#4f8cff] blur-xl opacity-50 animate-pulse" />

                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#5aa7ff] to-[#0033a0] p-[2px]">

                    <div className="w-full h-full rounded-full bg-[#1b1c1f] flex items-center justify-center overflow-hidden">

                      <Bot
                        className={`w-8 h-8 text-blue-300 transition-all duration-500 ${
                          thinking
                            ? "animate-bounce"
                            : "animate-pulse"
                        }`}
                      />

                    </div>

                  </div>

                  <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-[#1b1c1f]" />

                </div>

                <div>

                  <h2 className="text-white font-semibold text-lg">

                    SHL AI

                  </h2>

                  <p className="text-xs text-blue-200 flex items-center gap-1">

                    <Sparkles className="w-3 h-3" />

                    Recruitment Intelligence

                  </p>

                </div>

              </div>

              <button
                onClick={() => setExpanded(false)}
                className="text-white/60 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>

            </div>

            {/* Thinking Status */}

            <div className="mt-4 rounded-xl bg-white/5 border border-white/10 px-3 py-2">

              <div className="flex items-center gap-2">

                <div
                  className={`w-2 h-2 rounded-full ${
                    thinking
                      ? "bg-yellow-400 animate-pulse"
                      : "bg-green-500"
                  }`}
                />

                <span className="text-xs text-white/70">

                  {thinking
                    ? "Analyzing your request..."
                    : "Ready to assist"}

                </span>

              </div>

            </div>

          </div>

          {/* Messages */}

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 custom-scrollbar">

                        {messages.length === 0 && (

              <div className="flex flex-col items-center justify-center h-full text-center">

                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0033a0] to-[#67a8ff] flex items-center justify-center mb-5 shadow-lg shadow-blue-500/20">

                  <Bot className="w-12 h-12 text-white animate-pulse" />

                </div>

                <h3 className="text-white text-xl font-semibold">
                  Hello 👋
                </h3>

                <p className="text-white/60 text-sm mt-2 max-w-[250px] leading-relaxed">
                  I'm your intelligent SHL Assistant.
                  Ask me about assessments, skills,
                  recommendations or recruitment.
                </p>

              </div>

            )}

            {messages.map((message, index) => (

              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                } animate-in fade-in slide-in-from-bottom-3 duration-300`}
              >

                {message.role === "assistant" && (

                  <div className="mr-2 mt-1">

                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4f8cff] to-[#0033a0] flex items-center justify-center shadow-md">

                      <Bot className="w-5 h-5 text-white" />

                    </div>

                  </div>

                )}

                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md transition-all duration-300 ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-[#0033a0] to-[#2458d3] text-white rounded-br-md"
                      : "bg-white/10 backdrop-blur-lg border border-white/10 text-white rounded-bl-md"
                  }`}
                >

                  {message.content}

                </div>

              </div>

            ))}

            {thinking && (

              <div className="flex justify-start animate-in fade-in duration-300">

                <div className="mr-2">

                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4f8cff] to-[#0033a0] flex items-center justify-center">

                    <Bot className="w-5 h-5 text-white animate-pulse" />

                  </div>

                </div>

                <div className="rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10 px-4 py-3">

                  <div className="flex gap-2">

                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" />

                    <span
                      className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                      style={{
                        animationDelay: "0.15s",
                      }}
                    />

                    <span
                      className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
                      style={{
                        animationDelay: "0.3s",
                      }}
                    />

                  </div>

                  <p className="text-[11px] text-white/60 mt-2">

                    Searching SHL assessments...

                  </p>

                </div>

              </div>

            )}

            <div ref={messagesEndRef} />

          </div>

                    {/* Bottom Input Area */}

          <div className="border-t border-white/10 bg-black/20 backdrop-blur-xl p-4">

            {/* Quick Suggestions */}

            <div className="flex flex-wrap gap-2 mb-3">

              {suggestions.map((item) => (

                <button
                  key={item}
                  onClick={() => {
                    if (!conversationActive) return;

                    onSendMessage(item);
                  }}
                  className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-1.5 text-[11px] text-white/70 transition-all hover:scale-105"
                >

                  <Search className="w-3 h-3" />

                  {item}

                </button>

              ))}

            </div>

            {/* Input */}

            <form
              onSubmit={submit}
              className="flex items-end gap-2"
            >

              {/* Voice */}

              <button
                type="button"
                className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition flex items-center justify-center"
                title="Voice Assistant (Coming Soon)"
              >

                <Mic className="w-5 h-5 text-blue-300" />

              </button>

              {/* Textbox */}

              <div className="flex-1 rounded-2xl bg-white/5 border border-white/10 focus-within:border-blue-500 transition">

                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  placeholder={
                    conversationActive
                      ? "Ask anything about SHL..."
                      : "Conversation closed"
                  }
                  disabled={!conversationActive}
                  className="w-full resize-none bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
                />

              </div>

              {/* Send */}

              <button
                type="submit"
                disabled={
                  !conversationActive ||
                  !input.trim()
                }
                className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0033a0] to-[#5aa7ff] hover:scale-105 transition disabled:opacity-40 disabled:hover:scale-100 flex items-center justify-center shadow-lg"
              >

                <Send className="w-5 h-5 text-white" />

              </button>

            </form>

            {/* Footer */}

            <div className="flex items-center justify-between mt-3 text-[11px] text-white/40">

              <span>

                Powered by SHL AI

              </span>

              <span>

                {conversationActive
                  ? "Online ●"
                  : "Offline"}

              </span>

            </div>

          </div>

        </div>

      )}

            {/* Floating AI Orb */}

      <button
        onClick={() => setExpanded(!expanded)}
        className="group relative"
      >

        {/* Outer Glow */}

        <div className="absolute inset-0 rounded-full bg-[#3b82f6] blur-2xl opacity-40 animate-pulse" />

        {/* Ripple */}

        <div className="absolute inset-0 rounded-full border border-blue-400/20 animate-ping" />

        {/* Floating Animation */}

        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#66b3ff] via-[#3b82f6] to-[#0033a0] p-[3px] shadow-[0_0_40px_rgba(59,130,246,.55)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 animate-[float_4s_ease-in-out_infinite]">

          <div className="w-full h-full rounded-full bg-[#18191c] flex items-center justify-center overflow-hidden">

            <Bot
              className={`text-blue-300 transition-all duration-500 ${
                expanded
                  ? "w-11 h-11 rotate-12"
                  : "w-10 h-10"
              } ${
                thinking
                  ? "animate-bounce"
                  : "animate-pulse"
              }`}
            />

          </div>

        </div>

        {/* Online Dot */}

        <div className="absolute bottom-2 right-2">

          <span className="relative flex h-4 w-4">

            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />

            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-[#18191c]" />

          </span>

        </div>

        {/* Hover Tooltip */}

        <div className="absolute right-24 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition pointer-events-none">

          <div className="rounded-xl bg-[#202124] border border-white/10 px-3 py-2 whitespace-nowrap shadow-xl">

            <p className="text-white text-sm font-medium">

              SHL AI Assistant

            </p>

            <p className="text-[11px] text-white/50">

              Recruitment Intelligence

            </p>

          </div>

        </div>

      </button>

    </div>
  );
}