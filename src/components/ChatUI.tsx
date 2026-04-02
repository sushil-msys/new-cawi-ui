"use client";

import { useState, useRef, useEffect } from "react";

/* ── Types ────────────────────────────────────────────────── */
type Role = "user" | "agent";
interface Message { id: string; role: Role; content: string; timestamp: Date; }
interface Conversation { id: string; title: string; preview: string; active?: boolean; }

/* ── Theme definitions ────────────────────────────────────── */
interface Theme {
  id: string;
  name: string;
  emoji: string;
  // page
  pageBg: string;
  // sidebar
  sidebarBg: string;
  sidebarBorder: string;
  sidebarHeaderBg: string;
  // header
  headerBg: string;
  headerBorder: string;
  // messages area
  messagesBg: string;
  // input bar
  inputBarBg: string;
  inputBarBorder: string;
  inputBoxBg: string;
  inputBoxBorder: string;
  inputBoxFocusBorder: string;
  inputBoxFocusRing: string;
  // text
  titleColor: string;
  subtitleColor: string;
  bodyColor: string;
  mutedColor: string;
  // bubble agent
  agentBubbleBg: string;
  agentBubbleBorder: string;
  agentBubbleText: string;
  // bubble user
  userBubbleBg: string;
  userBubbleText: string;
  userBubbleShadow: string;
  // button row
  iconBtnColor: string;
  iconBtnHoverBg: string;
  // active conv
  activeConvBg: string;
  activeConvBorder: string;
  activeConvText: string;
  // chip
  chipBg: string;
  chipBorder: string;
  chipText: string;
  // new chat button
  newChatBg: string;
  newChatBorder: string;
  newChatText: string;
  // send button active
  sendActiveBg: string;
  sendActiveShadow: string;
  sendDisabledBg: string;
  sendDisabledText: string;
  // user profile
  profileHoverBg: string;
  // kbd
  kbdBg: string;
  kbdText: string;
  // backdrop style (for glass themes)
  useBlur: boolean;
  blobs?: React.ReactNode;
}

const themes: Theme[] = [
  /* ── 1. Light ─────────────────────────────────────── */
  {
    id: "light",
    name: "Light",
    emoji: "☀️",
    useBlur: true,
    pageBg: "linear-gradient(180deg,#f7f6fb 0%,#eff4f8 100%)",
    sidebarBg: "rgba(255,255,255,0.58)",
    sidebarBorder: "1px solid rgba(255,255,255,0.72)",
    sidebarHeaderBg: "rgba(255,255,255,0.52)",
    headerBg: "rgba(255,255,255,0.5)",
    headerBorder: "1px solid rgba(255,255,255,0.68)",
    messagesBg: "transparent",
    inputBarBg: "rgba(255,255,255,0.46)",
    inputBarBorder: "1px solid rgba(255,255,255,0.68)",
    inputBoxBg: "rgba(255,255,255,0.62)",
    inputBoxBorder: "1px solid rgba(255,255,255,0.82)",
    inputBoxFocusBorder: "#8b5cf6",
    inputBoxFocusRing: "0 0 0 3px rgba(139,92,246,0.12)",
    titleColor: "#111827",
    subtitleColor: "#6b7280",
    bodyColor: "#1f2937",
    mutedColor: "#9ca3af",
    agentBubbleBg: "rgba(255,255,255,0.72)",
    agentBubbleBorder: "1px solid rgba(255,255,255,0.82)",
    agentBubbleText: "#1f2937",
    userBubbleBg: "linear-gradient(135deg,#7c3aed,#4f46e5)",
    userBubbleText: "#ffffff",
    userBubbleShadow: "0 2px 8px rgba(124,58,237,0.18)",
    iconBtnColor: "#7d8596",
    iconBtnHoverBg: "rgba(255,255,255,0.45)",
    activeConvBg: "rgba(245,243,255,0.78)",
    activeConvBorder: "1px solid rgba(196,181,253,0.72)",
    activeConvText: "#6d28d9",
    chipBg: "rgba(245,243,255,0.72)",
    chipBorder: "1px solid rgba(196,181,253,0.68)",
    chipText: "#7c3aed",
    newChatBg: "rgba(255,255,255,0.48)",
    newChatBorder: "1px solid rgba(255,255,255,0.72)",
    newChatText: "#6b7280",
    sendActiveBg: "linear-gradient(135deg,#7c3aed,#4f46e5)",
    sendActiveShadow: "0 2px 6px rgba(124,58,237,0.2)",
    sendDisabledBg: "rgba(255,255,255,0.45)",
    sendDisabledText: "#d1d5db",
    profileHoverBg: "rgba(255,255,255,0.45)",
    kbdBg: "rgba(255,255,255,0.62)",
    kbdText: "#6b7280",
  },
  /* ── 2. Blue / Purple (glass) ──────────────────────── */
  {
    id: "glass",
    name: "Blue / Purple",
    emoji: "🫧",
    useBlur: true,
    pageBg: "linear-gradient(140deg,#0f0c29 0%,#1a0533 15%,#302b63 35%,#24243e 55%,#0f3460 75%,#16213e 100%)",
    sidebarBg: "rgba(255,255,255,0.07)",
    sidebarBorder: "1px solid rgba(255,255,255,0.1)",
    sidebarHeaderBg: "rgba(255,255,255,0.04)",
    headerBg: "rgba(255,255,255,0.07)",
    headerBorder: "1px solid rgba(255,255,255,0.08)",
    messagesBg: "transparent",
    inputBarBg: "rgba(255,255,255,0.07)",
    inputBarBorder: "1px solid rgba(255,255,255,0.08)",
    inputBoxBg: "rgba(255,255,255,0.1)",
    inputBoxBorder: "1px solid rgba(255,255,255,0.16)",
    inputBoxFocusBorder: "rgba(167,139,250,0.5)",
    inputBoxFocusRing: "0 0 0 3px rgba(139,92,246,0.15)",
    titleColor: "rgba(255,255,255,0.92)",
    subtitleColor: "rgba(255,255,255,0.38)",
    bodyColor: "rgba(255,255,255,0.85)",
    mutedColor: "rgba(255,255,255,0.28)",
    agentBubbleBg: "rgba(255,255,255,0.1)",
    agentBubbleBorder: "1px solid rgba(255,255,255,0.14)",
    agentBubbleText: "rgba(255,255,255,0.85)",
    userBubbleBg: "linear-gradient(135deg,rgba(124,58,237,0.82),rgba(79,70,229,0.82))",
    userBubbleText: "#ffffff",
    userBubbleShadow: "0 8px 24px rgba(109,40,217,0.4)",
    iconBtnColor: "rgba(255,255,255,0.35)",
    iconBtnHoverBg: "rgba(255,255,255,0.08)",
    activeConvBg: "rgba(139,92,246,0.2)",
    activeConvBorder: "1px solid rgba(139,92,246,0.35)",
    activeConvText: "#c4b5fd",
    chipBg: "rgba(255,255,255,0.08)",
    chipBorder: "1px solid rgba(255,255,255,0.12)",
    chipText: "rgba(255,255,255,0.6)",
    newChatBg: "rgba(255,255,255,0.06)",
    newChatBorder: "1px solid rgba(255,255,255,0.1)",
    newChatText: "rgba(255,255,255,0.55)",
    sendActiveBg: "linear-gradient(135deg,#8b5cf6,#6366f1)",
    sendActiveShadow: "0 4px 16px rgba(139,92,246,0.55)",
    sendDisabledBg: "rgba(255,255,255,0.06)",
    sendDisabledText: "rgba(255,255,255,0.22)",
    profileHoverBg: "rgba(255,255,255,0.06)",
    kbdBg: "rgba(255,255,255,0.08)",
    kbdText: "rgba(255,255,255,0.3)",
  },
  /* ── 3. Black ──────────────────────────────────────── */
  {
    id: "black",
    name: "Black",
    emoji: "🌑",
    useBlur: false,
    pageBg: "#000000",
    sidebarBg: "#0a0a0a",
    sidebarBorder: "1px solid #1a1a1a",
    sidebarHeaderBg: "#0a0a0a",
    headerBg: "#0a0a0a",
    headerBorder: "1px solid #1a1a1a",
    messagesBg: "#000000",
    inputBarBg: "#0a0a0a",
    inputBarBorder: "1px solid #1a1a1a",
    inputBoxBg: "#141414",
    inputBoxBorder: "1px solid #242424",
    inputBoxFocusBorder: "#7c3aed",
    inputBoxFocusRing: "0 0 0 3px rgba(124,58,237,0.18)",
    titleColor: "#f9fafb",
    subtitleColor: "#525252",
    bodyColor: "#d4d4d4",
    mutedColor: "#3f3f3f",
    agentBubbleBg: "#141414",
    agentBubbleBorder: "1px solid #242424",
    agentBubbleText: "#d4d4d4",
    userBubbleBg: "linear-gradient(135deg,#7c3aed,#4f46e5)",
    userBubbleText: "#ffffff",
    userBubbleShadow: "0 4px 14px rgba(124,58,237,0.4)",
    iconBtnColor: "#404040",
    iconBtnHoverBg: "#1a1a1a",
    activeConvBg: "rgba(124,58,237,0.14)",
    activeConvBorder: "1px solid rgba(124,58,237,0.28)",
    activeConvText: "#a78bfa",
    chipBg: "#141414",
    chipBorder: "1px solid #242424",
    chipText: "#a78bfa",
    newChatBg: "#141414",
    newChatBorder: "1px solid #242424",
    newChatText: "#525252",
    sendActiveBg: "linear-gradient(135deg,#7c3aed,#4f46e5)",
    sendActiveShadow: "0 4px 14px rgba(124,58,237,0.4)",
    sendDisabledBg: "#141414",
    sendDisabledText: "#2e2e2e",
    profileHoverBg: "#141414",
    kbdBg: "#1a1a1a",
    kbdText: "#404040",
  },
  /* ── 4. Grey ───────────────────────────────────────── */
  {
    id: "grey",
    name: "Grey",
    emoji: "🩶",
    useBlur: false,
    pageBg: "#e5e7eb",
    sidebarBg: "#f3f4f6",
    sidebarBorder: "1px solid #d1d5db",
    sidebarHeaderBg: "#f3f4f6",
    headerBg: "#f3f4f6",
    headerBorder: "1px solid #d1d5db",
    messagesBg: "#e5e7eb",
    inputBarBg: "#f3f4f6",
    inputBarBorder: "1px solid #d1d5db",
    inputBoxBg: "#ffffff",
    inputBoxBorder: "1px solid #d1d5db",
    inputBoxFocusBorder: "#6b7280",
    inputBoxFocusRing: "0 0 0 3px rgba(107,114,128,0.15)",
    titleColor: "#111827",
    subtitleColor: "#6b7280",
    bodyColor: "#374151",
    mutedColor: "#9ca3af",
    agentBubbleBg: "#ffffff",
    agentBubbleBorder: "1px solid #d1d5db",
    agentBubbleText: "#374151",
    userBubbleBg: "linear-gradient(135deg,#374151,#1f2937)",
    userBubbleText: "#ffffff",
    userBubbleShadow: "0 4px 14px rgba(31,41,55,0.25)",
    iconBtnColor: "#9ca3af",
    iconBtnHoverBg: "#e5e7eb",
    activeConvBg: "#e5e7eb",
    activeConvBorder: "1px solid #d1d5db",
    activeConvText: "#374151",
    chipBg: "#e5e7eb",
    chipBorder: "1px solid #d1d5db",
    chipText: "#4b5563",
    newChatBg: "#e5e7eb",
    newChatBorder: "1px solid #d1d5db",
    newChatText: "#6b7280",
    sendActiveBg: "linear-gradient(135deg,#374151,#1f2937)",
    sendActiveShadow: "0 4px 12px rgba(31,41,55,0.3)",
    sendDisabledBg: "#e5e7eb",
    sendDisabledText: "#d1d5db",
    profileHoverBg: "#e5e7eb",
    kbdBg: "#e5e7eb",
    kbdText: "#6b7280",
  },
];

/* ── Seed data ────────────────────────────────────────────── */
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

/* ── Blobs for glass/ocean themes ────────────────────────── */
function GlassBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      <div className="absolute rounded-full" style={{ top: "-10%", left: "-5%", width: 700, height: 700, background: "radial-gradient(circle,#7c3aed 0%,transparent 65%)", opacity: 0.6, filter: "blur(60px)" }} />
      <div className="absolute rounded-full" style={{ top: "20%", right: "-10%", width: 600, height: 600, background: "radial-gradient(circle,#0ea5e9 0%,transparent 65%)", opacity: 0.5, filter: "blur(60px)" }} />
      <div className="absolute rounded-full" style={{ bottom: "-10%", left: "30%", width: 650, height: 650, background: "radial-gradient(circle,#6366f1 0%,transparent 65%)", opacity: 0.5, filter: "blur(60px)" }} />
      <div className="absolute rounded-full" style={{ top: "55%", left: "5%", width: 400, height: 400, background: "radial-gradient(circle,#ec4899 0%,transparent 65%)", opacity: 0.35, filter: "blur(60px)" }} />
    </div>
  );
}

function LightBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(46% 42% at 14% 18%, rgba(214, 234, 224, 0.9) 0%, rgba(214, 234, 224, 0) 72%)",
            "radial-gradient(42% 38% at 84% 14%, rgba(198, 226, 245, 0.75) 0%, rgba(198, 226, 245, 0) 70%)",
            "radial-gradient(34% 32% at 52% 54%, rgba(219, 209, 255, 0.55) 0%, rgba(219, 209, 255, 0) 74%)",
            "radial-gradient(38% 34% at 16% 86%, rgba(233, 238, 220, 0.72) 0%, rgba(233, 238, 220, 0) 72%)",
            "linear-gradient(180deg, #f6f4fa 0%, #eef4f7 100%)",
          ].join(", "),
        }}
      />
      <div className="absolute rounded-full" style={{ top: "-8%", left: "-10%", width: 720, height: 720, background: "radial-gradient(circle,rgba(215,232,223,0.9) 0%, rgba(215,232,223,0.45) 32%, transparent 70%)", opacity: 0.9, filter: "blur(120px)" }} />
      <div className="absolute rounded-full" style={{ top: "-10%", right: "-12%", width: 680, height: 680, background: "radial-gradient(circle,rgba(203,227,246,0.85) 0%, rgba(203,227,246,0.4) 36%, transparent 72%)", opacity: 0.82, filter: "blur(125px)" }} />
      <div className="absolute rounded-full" style={{ bottom: "-18%", left: "-4%", width: 760, height: 760, background: "radial-gradient(circle,rgba(231,238,221,0.8) 0%, rgba(231,238,221,0.36) 34%, transparent 74%)", opacity: 0.9, filter: "blur(135px)" }} />
      <div className="absolute rounded-full" style={{ left: "34%", top: "24%", width: 520, height: 520, background: "radial-gradient(circle,rgba(220,211,255,0.55) 0%, rgba(220,211,255,0.22) 38%, transparent 74%)", opacity: 0.72, filter: "blur(120px)" }} />
    </div>
  );
}


/* ── Avatar ───────────────────────────────────────────────── */
function AgentAvatar({ t }: { t: Theme }) {
  return (
    <div
      className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center"
      style={{ background: t.sendActiveBg, boxShadow: t.sendActiveShadow }}
    >
      <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
        <path d="M7 1L13 4.5V9.5L7 13L1 9.5V4.5L7 1Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/* ── Typing indicator ─────────────────────────────────────── */
function TypingIndicator({ t }: { t: Theme }) {
  return (
    <div className="flex items-end gap-2.5 mb-5">
      <AgentAvatar t={t} />
      <div
        className="rounded-2xl rounded-bl-md px-4 py-3"
        style={{
          background: t.agentBubbleBg,
          border: t.agentBubbleBorder,
          backdropFilter: t.useBlur ? "blur(32px) saturate(180%)" : undefined,
          WebkitBackdropFilter: t.useBlur ? "blur(32px) saturate(180%)" : undefined,
        }}
      >
        <div className="flex items-center gap-1.5 h-4">
          {[0, 140, 280].map((d) => (
            <span key={d} className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: t.mutedColor, animationDelay: `${d}ms` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Message bubble ───────────────────────────────────────── */
function MessageBubble({ message, t }: { message: Message; t: Theme }) {
  const isUser = message.role === "user";
  const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (isUser) {
    return (
      <div className="flex justify-end mb-5">
        <div className="max-w-[72%]">
          <div
            className="rounded-2xl rounded-br-md px-4 py-3 text-[13px] leading-relaxed"
            style={{ background: t.userBubbleBg, color: t.userBubbleText, boxShadow: t.userBubbleShadow }}
          >
            {message.content}
          </div>
          <p suppressHydrationWarning className="text-[10px] mt-1.5 text-right" style={{ color: t.mutedColor }}>{time}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2.5 mb-5">
      <AgentAvatar t={t} />
      <div className="max-w-[72%]">
        <div
          className="rounded-2xl rounded-bl-md px-4 py-3 text-[13px] leading-relaxed"
          style={{
            background: t.agentBubbleBg,
            border: t.agentBubbleBorder,
            color: t.agentBubbleText,
            backdropFilter: t.useBlur ? "blur(32px) saturate(180%)" : undefined,
            WebkitBackdropFilter: t.useBlur ? "blur(32px) saturate(180%)" : undefined,
            boxShadow: t.useBlur ? "0 4px 20px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.1)" : t.id === "light" || t.id === "grey" ? "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)" : "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          {message.content}
        </div>
        <p suppressHydrationWarning className="text-[10px] mt-1.5 pl-1" style={{ color: t.mutedColor }}>{time}</p>
      </div>
    </div>
  );
}

/* ── Theme picker panel ───────────────────────────────────── */
function ThemePicker({ current, onSelect, onClose, t }: { current: string; onSelect: (id: string) => void; onClose: () => void; t: Theme }) {
  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40" onClick={onClose} />
      {/* Panel */}
      <div
        className="absolute right-4 top-16 z-50 rounded-2xl p-4 w-64 shadow-2xl"
        style={{
          background: t.useBlur ? "rgba(20,20,35,0.85)" : t.sidebarBg,
          backdropFilter: t.useBlur ? "blur(40px) saturate(180%)" : undefined,
          WebkitBackdropFilter: t.useBlur ? "blur(40px) saturate(180%)" : undefined,
          border: t.sidebarBorder,
          boxShadow: "0 24px 48px rgba(0,0,0,0.2), 0 8px 16px rgba(0,0,0,0.12)",
        }}
      >
        <p className="text-[11px] font-semibold uppercase tracking-widest mb-3" style={{ color: t.mutedColor }}>
          Appearance
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {themes.map((th) => (
            <button
              key={th.id}
              onClick={() => { onSelect(th.id); onClose(); }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left"
              style={{
                background: current === th.id ? t.activeConvBg : "transparent",
                border: current === th.id ? t.activeConvBorder : "1px solid transparent",
              }}
            >
              {/* Swatch */}
              <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-base" style={{ background: typeof th.pageBg === "string" && th.pageBg.startsWith("linear") ? th.pageBg : th.pageBg, border: "1px solid rgba(0,0,0,0.08)" }}>
                {th.emoji}
              </div>
              <div>
                <p className="text-[13px] font-medium" style={{ color: current === th.id ? t.activeConvText : t.bodyColor }}>{th.name}</p>
                <p className="text-[11px]" style={{ color: t.mutedColor }}>
                  {th.id === "light" ? "Clean & minimal" : th.id === "glass" ? "macOS vibrancy glass" : th.id === "black" ? "Pure black" : "Neutral grey"}
                </p>
              </div>
              {current === th.id && (
                <svg className="ml-auto shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7L6 11L12 3" stroke={t.activeConvText} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ── Root component ───────────────────────────────────────── */
export default function ChatUI() {
  const [themeId, setThemeId] = useState("light");
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const responseIndex = useRef(0);

  const t = themes.find((th) => th.id === themeId)!;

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
    <div
      className="flex h-screen overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif", background: t.pageBg, position: "relative" }}
    >
      {/* Background color fields for depth through translucent surfaces */}
      {t.id === "light" && <LightBlobs />}
      {t.id === "glass" && <GlassBlobs />}

      {/* ── Sidebar ── */}
      <aside
        className={`shrink-0 flex flex-col transition-all duration-300 ${sidebarOpen ? "w-60" : "w-0 overflow-hidden"}`}
        style={{
          position: "relative", zIndex: 10,
          background: t.sidebarBg,
          borderRight: t.sidebarBorder,
          backdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
          WebkitBackdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
          boxShadow: t.useBlur ? "inset 0 1px 0 rgba(255,255,255,0.12)" : undefined,
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 h-14 shrink-0" style={{ borderBottom: t.sidebarBorder, background: t.sidebarHeaderBg }}>
          <div className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0" style={{ background: t.sendActiveBg, boxShadow: t.sendActiveShadow }}>
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L13 4.5V9.5L7 13L1 9.5V4.5L7 1Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-[13px] font-semibold leading-tight" style={{ color: t.titleColor }}>CAWi</p>
            <p className="text-[10px] leading-none mt-0.5" style={{ color: t.mutedColor }}>Aziro&apos;s AI Assistance</p>
          </div>
        </div>

        {/* New chat */}
        <div className="px-3 py-3 shrink-0">
          <button
            onClick={newChat}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-medium transition-all"
            style={{ background: t.newChatBg, border: t.newChatBorder, color: t.newChatText }}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M7 2V12M2 7H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            New chat
          </button>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">
          <p className="text-[9px] uppercase tracking-[0.12em] font-semibold px-2 mb-2 mt-1" style={{ color: t.mutedColor }}>Recents</p>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setConversations((p) => p.map((c) => ({ ...c, active: c.id === conv.id })))}
              className="w-full text-left px-3 py-2.5 rounded-xl transition-all"
              style={conv.active
                ? { background: t.activeConvBg, border: t.activeConvBorder }
                : { background: "transparent", border: "1px solid transparent" }
              }
            >
              <p className="font-medium truncate text-[13px]" style={{ color: conv.active ? t.activeConvText : t.subtitleColor }}>{conv.title}</p>
              <p className="text-[11px] truncate mt-0.5" style={{ color: t.mutedColor }}>{conv.preview}</p>
            </button>
          ))}
        </div>

      </aside>

      {/* ── Main ── */}
      <div className="relative flex-1 flex flex-col min-w-0" style={{ zIndex: 10 }}>
        {/* Header */}
        <header
          className="flex items-center justify-between px-4 h-14 shrink-0"
          style={{
            background: t.headerBg,
            borderBottom: t.headerBorder,
            backdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
            WebkitBackdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
            boxShadow: t.useBlur ? "inset 0 1px 0 rgba(255,255,255,0.1)" : undefined,
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen((o) => !o)}
              className="w-8 h-8 flex items-center justify-center rounded-lg transition-all"
              style={{ color: t.iconBtnColor }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4H14M2 8H14M2 12H14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
            <div>
              <p className="text-[13px] font-semibold leading-tight" style={{ color: t.titleColor }}>CAWi</p>
              <p className="text-[11px] flex items-center gap-1.5" style={{ color: t.subtitleColor }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                Aziro&apos;s AI Assistance
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 relative">
            {/* Theme picker */}
            <button
              onClick={() => setShowThemePicker((v) => !v)}
              className="w-8 h-8 flex items-center justify-center rounded-lg transition-all text-base"
              style={{ color: t.iconBtnColor, background: showThemePicker ? t.iconBtnHoverBg : "transparent" }}
              title="Change theme"
            >
              🎨
            </button>
            {/* Right panel toggle */}
            <button
              onClick={() => setRightPanelOpen((o) => !o)}
              className="w-8 h-8 flex items-center justify-center rounded-lg transition-all"
              style={{ color: rightPanelOpen ? t.activeConvText : t.iconBtnColor, background: rightPanelOpen ? t.activeConvBg : "transparent" }}
              title="User profile"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M2.5 13.5C2.5 11.015 5.015 9 8 9s5.5 2.015 5.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </button>

            {showThemePicker && (
              <ThemePicker current={themeId} onSelect={setThemeId} onClose={() => setShowThemePicker(false)} t={t} />
            )}
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto" style={{ background: t.messagesBg }}>
          <div className="max-w-4xl mx-auto px-6 pt-8 pb-4">
            {messages.map((msg) => <MessageBubble key={msg.id} message={msg} t={t} />)}
            {isTyping && <TypingIndicator t={t} />}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Input */}
        <div
          className="shrink-0 px-5 py-4"
          style={{
            background: t.inputBarBg,
            borderTop: t.inputBarBorder,
            backdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
            WebkitBackdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
          }}
        >
          <div className="max-w-4xl mx-auto">
            {messages.filter((m) => m.role === "user").length === 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {["What is AG-UI?", "How does streaming work?", "Explain shared state"].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setInput(chip)}
                    className="px-3 py-1.5 rounded-full text-[12px] font-medium transition-all"
                    style={{ background: t.chipBg, border: t.chipBorder, color: t.chipText }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div
              className="flex items-end gap-3 rounded-2xl px-4 py-3 transition-all"
              style={{ background: t.inputBoxBg, border: t.inputBoxBorder, boxShadow: t.useBlur ? "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)" : "0 1px 4px rgba(0,0,0,0.06)" }}
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                onFocus={(e) => { e.currentTarget.parentElement!.style.borderColor = t.inputBoxFocusBorder; e.currentTarget.parentElement!.style.boxShadow = t.inputBoxFocusRing; }}
                onBlur={(e) => { e.currentTarget.parentElement!.style.borderColor = ""; e.currentTarget.parentElement!.style.boxShadow = t.useBlur ? "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)" : "0 1px 4px rgba(0,0,0,0.06)"; }}
                placeholder="Message CAWi…"
                rows={1}
                className="flex-1 bg-transparent text-[13px] resize-none outline-none leading-relaxed min-h-5.5 max-h-40"
                style={{ color: t.bodyColor }}
              />
              <div className="flex items-center gap-2 shrink-0">
                <button className="w-7 h-7 flex items-center justify-center transition-colors" style={{ color: t.mutedColor }}>
                  <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                    <path d="M13 6.5L7 12.5C5.9 13.6 4.1 13.6 3 12.5C1.9 11.4 1.9 9.6 3 8.5L9.5 2C10.2 1.3 11.3 1.3 12 2C12.7 2.7 12.7 3.8 12 4.5L5.5 11C5.2 11.3 4.7 11.3 4.4 11C4.1 10.7 4.1 10.2 4.4 9.9L10 4.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </button>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="w-8 h-8 flex items-center justify-center rounded-full transition-all"
                  style={input.trim() && !isTyping
                    ? { background: t.sendActiveBg, boxShadow: t.sendActiveShadow, color: "white" }
                    : { background: t.sendDisabledBg, color: t.sendDisabledText, cursor: "not-allowed" }
                  }
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M13 1L6 8M13 1L9 13L6 8M13 1L1 5L6 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>

            <p className="text-[10px] text-center mt-2" style={{ color: t.mutedColor }}>
              <kbd className="px-1 py-0.5 rounded font-mono text-[9px]" style={{ background: t.kbdBg, color: t.kbdText }}>Enter</kbd>
              {" "}to send{" · "}
              <kbd className="px-1 py-0.5 rounded font-mono text-[9px]" style={{ background: t.kbdBg, color: t.kbdText }}>Shift+Enter</kbd>
              {" "}for new line
            </p>
          </div>
        </div>
      </div>

      {/* ── Right panel ── */}
      <aside
        className={`shrink-0 flex flex-col transition-all duration-300 ${rightPanelOpen ? "w-72" : "w-0 overflow-hidden"}`}
        style={{
          position: "relative", zIndex: 10,
          background: t.sidebarBg,
          borderLeft: t.sidebarBorder,
          backdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
          WebkitBackdropFilter: t.useBlur ? "blur(56px) saturate(180%)" : undefined,
        }}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between px-4 h-14 shrink-0" style={{ borderBottom: t.sidebarBorder, background: t.sidebarHeaderBg }}>
          <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: t.mutedColor }}>Profile</p>
          <button
            onClick={() => setRightPanelOpen(false)}
            className="w-7 h-7 flex items-center justify-center rounded-lg transition-all"
            style={{ color: t.mutedColor }}
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1 1L12 12M12 1L1 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Avatar + name */}
        <div className="px-4 py-6 flex flex-col items-center text-center shrink-0" style={{ borderBottom: t.sidebarBorder }}>
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-3"
            style={{ background: t.sendActiveBg, boxShadow: t.sendActiveShadow }}
          >
            S
          </div>
          <p className="text-[15px] font-semibold" style={{ color: t.titleColor }}>Sushil Shinde</p>
          <p className="text-[12px] mt-0.5" style={{ color: t.mutedColor }}>sushil@aziro.ai</p>
          <span
            className="mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
            style={{ background: t.chipBg, border: t.chipBorder, color: t.chipText }}
          >
            Free plan
          </span>
        </div>

        {/* Info rows */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          <p className="text-[9px] uppercase tracking-widest font-semibold mb-2" style={{ color: t.mutedColor }}>Session</p>
          {[
            { label: "Model", value: "CAWi v1" },
            { label: "Messages", value: String(messages.length) },
            { label: "Status", value: "Active" },
            { label: "Plan", value: "Free" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-2 px-3 rounded-xl" style={{ background: t.newChatBg, border: t.newChatBorder }}>
              <span className="text-[12px]" style={{ color: t.mutedColor }}>{label}</span>
              <span className="text-[12px] font-medium" style={{ color: t.bodyColor }}>{value}</span>
            </div>
          ))}

          <p className="text-[9px] uppercase tracking-widest font-semibold mb-2 mt-4" style={{ color: t.mutedColor }}>Appearance</p>
          <div className="grid grid-cols-2 gap-1.5">
            {themes.map((th) => (
              <button
                key={th.id}
                onClick={() => setThemeId(th.id)}
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all"
                style={themeId === th.id
                  ? { background: t.activeConvBg, border: t.activeConvBorder }
                  : { background: t.newChatBg, border: t.newChatBorder }
                }
              >
                <span className="text-lg">{th.emoji}</span>
                <span className="text-[11px] font-medium" style={{ color: themeId === th.id ? t.activeConvText : t.mutedColor }}>{th.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sign out */}
        <div className="px-4 py-4 shrink-0" style={{ borderTop: t.sidebarBorder }}>
          <button
            className="w-full py-2 rounded-xl text-[13px] font-medium transition-all"
            style={{ background: t.newChatBg, border: t.newChatBorder, color: t.mutedColor }}
          >
            Sign out
          </button>
        </div>
      </aside>
    </div>
  );
}
