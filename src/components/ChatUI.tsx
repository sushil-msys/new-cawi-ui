"use client";

import { useState, useRef, useEffect } from "react";

type Role = "user" | "agent";
interface Message { id: string; role: Role; content: string; timestamp: Date; }
interface Conversation { id: string; title: string; preview: string; active?: boolean; }

const initialConversations: Conversation[] = [
  { id: "1", title: "AG-UI Protocol overview", preview: "What is AG-UI and how does it work?", active: true },
  { id: "2", title: "Shared State design", preview: "How do agents and UIs share state?" },
  { id: "3", title: "Human-in-the-loop setup", preview: "Pause agent and await confirmation" },
  { id: "4", title: "Streaming GenUI", preview: "Real-time component rendering" },
];

const initialMessages: Message[] = [
  { id: "1", role: "agent", content: "Hello! I'm CAWi, Aziro's AI Assistance. I can help you build agentic interfaces, integrate AI agents with your frontend, and explore the AG-UI protocol. What would you like to explore?", timestamp: new Date(Date.now() - 60000) },
  { id: "2", role: "user", content: "What is AG-UI exactly?", timestamp: new Date(Date.now() - 50000) },
  { id: "3", role: "agent", content: "AG-UI is an open protocol that standardizes how AI agents communicate with frontend applications. It defines a rich, bidirectional event stream between your agent backend and the user's browser — enabling real-time streaming, generative UI, shared state, and human-in-the-loop interactions.", timestamp: new Date(Date.now() - 45000) },
];

const MOCK_RESPONSES = [
  "Great question! AG-UI supports bidirectional streaming so your frontend gets live updates as the agent processes your request. This means you can render partial UI states before the agent finishes.",
  "The Shared State feature lets both the agent and UI read from and write to a common state object. This eliminates sync issues and lets your agent directly mutate frontend state in real time.",
  "Human-in-the-loop works by emitting a special INTERRUPT event that pauses the agent workflow. The UI renders a confirmation dialog, collects user input, and resumes the agent with the response.",
  "Tool-Based GenUI means your agent can invoke UI-rendering tools directly from its reasoning loop. The frontend listens for tool call events and renders the matching component.",
  "AG-UI is framework-agnostic. You can use it with LangGraph, Mastra, CrewAI, or any custom agent backend. Adapters exist for React, Vue, and vanilla JS.",
];

function AgentAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
      <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
        <path d="M7 1L13 4.5V9.5L7 13L1 9.5V4.5L7 1Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 mb-5">
      <AgentAvatar />
      <div className="rounded-2xl rounded-bl-md px-4 py-3 bg-white border border-gray-200 shadow-sm">
        <div className="flex items-center gap-1.5 h-4">
          {[0, 140, 280].map((d) => (
            <span key={d} className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (isUser) {
    return (
      <div className="flex justify-end mb-5">
        <div className="max-w-[72%]">
          <div className="rounded-2xl rounded-br-md px-4 py-3 text-sm leading-relaxed text-white bg-linear-to-br from-violet-600 to-indigo-500 shadow-sm">
            {message.content}
          </div>
          <p className="text-[10px] text-gray-400 mt-1 text-right">{time}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2.5 mb-5">
      <AgentAvatar />
      <div className="max-w-[72%]">
        <div className="rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-relaxed text-gray-800 bg-white border border-gray-200 shadow-sm">
          {message.content}
        </div>
        <p className="text-[10px] text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}

export default function ChatUI() {
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const responseIndex = useRef(0);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);

  function handleSend() {
    const text = input.trim();
    if (!text || isTyping) return;
    setMessages((p) => [...p, { id: Date.now().toString(), role: "user", content: text, timestamp: new Date() }]);
    setInput("");
    setIsTyping(true);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setTimeout(() => {
      const reply = MOCK_RESPONSES[responseIndex.current % MOCK_RESPONSES.length];
      responseIndex.current++;
      setMessages((p) => [...p, { id: (Date.now() + 1).toString(), role: "agent", content: reply, timestamp: new Date() }]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    const ta = e.target;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
  }

  function newChat() {
    setConversations((p) => [
      { id: Date.now().toString(), title: "New conversation", preview: "Just started", active: true },
      ...p.map((c) => ({ ...c, active: false })),
    ]);
    setMessages([{ id: "init", role: "agent", content: "Hi! How can I help you today?", timestamp: new Date() }]);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50" style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside className={`shrink-0 flex flex-col bg-white border-r border-gray-200 transition-all duration-300 ${sidebarOpen ? "w-60" : "w-0 overflow-hidden"}`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 h-14 shrink-0 border-b border-gray-100">
          <div className="w-7 h-7 rounded-lg bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-sm">
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L13 4.5V9.5L7 13L1 9.5V4.5L7 1Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">CAWi</p>
            <p className="text-[10px] text-gray-400 leading-none">Aziro's AI Assistance</p>
          </div>
        </div>

        {/* New chat */}
        <div className="px-3 py-3 shrink-0">
          <button
            onClick={newChat}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200 transition-all"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M7 2V12M2 7H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            New chat
          </button>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
          <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold px-2 mb-2 mt-1">Recents</p>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setConversations((p) => p.map((c) => ({ ...c, active: c.id === conv.id })))}
              className={`w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm ${
                conv.active ? "bg-violet-50 border border-violet-100" : "hover:bg-gray-100 border border-transparent"
              }`}
            >
              <p className={`font-medium truncate text-[13px] ${conv.active ? "text-violet-700" : "text-gray-700"}`}>{conv.title}</p>
              <p className="text-[11px] text-gray-400 truncate mt-0.5">{conv.preview}</p>
            </button>
          ))}
        </div>

        {/* User */}
        <div className="px-3 py-3 shrink-0 border-t border-gray-100">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-gray-100 cursor-pointer transition-all">
            <div className="w-7 h-7 rounded-full bg-linear-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
              S
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-gray-800 truncate">Sushil</p>
              <p className="text-[11px] text-gray-400 truncate">Free plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-4 h-14 shrink-0 bg-white border-b border-gray-200">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen((o) => !o)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4H14M2 8H14M2 12H14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
            <div>
              <p className="text-[13px] font-semibold text-gray-900 leading-tight">CAWi</p>
              <p className="text-[11px] text-emerald-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                Aziro's AI Assistance
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all">
              <svg width="14" height="14" viewBox="0 0 15 15" fill="none"><circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.3"/><path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all">
              <svg width="14" height="14" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="3" r="1.1" fill="currentColor"/><circle cx="7.5" cy="7.5" r="1.1" fill="currentColor"/><circle cx="7.5" cy="12" r="1.1" fill="currentColor"/></svg>
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-170 mx-auto px-5 pt-8 pb-4">
            {messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)}
            {isTyping && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Input */}
        <div className="shrink-0 px-5 py-4 bg-white border-t border-gray-200">
          <div className="max-w-170 mx-auto">
            {messages.filter((m) => m.role === "user").length === 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {["What is AG-UI?", "How does streaming work?", "Explain shared state"].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setInput(chip)}
                    className="px-3 py-1.5 rounded-full text-[12px] font-medium text-violet-600 bg-violet-50 hover:bg-violet-100 border border-violet-100 transition-all"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-end gap-3 rounded-xl px-4 py-3 bg-white border border-gray-200 shadow-sm focus-within:border-violet-300 focus-within:ring-2 focus-within:ring-violet-100 transition-all">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Message CAWi…"
                rows={1}
                className="flex-1 bg-transparent text-[13px] text-gray-800 placeholder-gray-400 resize-none outline-none leading-relaxed min-h-5.5 max-h-40"
              />
              <div className="flex items-center gap-2 shrink-0">
                <button className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                    <path d="M13 6.5L7 12.5C5.9 13.6 4.1 13.6 3 12.5C1.9 11.4 1.9 9.6 3 8.5L9.5 2C10.2 1.3 11.3 1.3 12 2C12.7 2.7 12.7 3.8 12 4.5L5.5 11C5.2 11.3 4.7 11.3 4.4 11C4.1 10.7 4.1 10.2 4.4 9.9L10 4.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </button>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                    input.trim() && !isTyping
                      ? "bg-linear-to-br from-violet-600 to-indigo-500 text-white shadow-sm hover:brightness-110"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M13 1L6 8M13 1L9 13L6 8M13 1L1 5L6 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            <p className="text-[10px] text-gray-400 text-center mt-2">
              <kbd className="px-1 py-0.5 rounded bg-gray-100 font-mono text-[9px]">Enter</kbd> to send
              {" · "}
              <kbd className="px-1 py-0.5 rounded bg-gray-100 font-mono text-[9px]">Shift+Enter</kbd> for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
