"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { X, Send, RotateCcw, ArrowRight } from "lucide-react";

/**
 * Custom Zinfell AI Orb Component
 * Distinct iridescent spherical gradient with volumetric lighting & subtle micro-texture
 */
export function ZinfellAiOrb({
  size = 28,
  isPulsing = true,
  className = "",
}: {
  size?: number;
  isPulsing?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 rounded-full select-none ${className}`}
    >
      {/* Outer ambient luminescence halo */}
      <div
        className={`absolute -inset-1 rounded-full opacity-60 blur-xs transition-opacity duration-300 ${
          isPulsing ? "animate-pulse" : ""
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.45) 0%, rgba(56, 189, 248, 0.25) 50%, transparent 80%)",
        }}
      />

      {/* Main 3D Spherical Orb with custom mesh gradient */}
      <div className="relative h-full w-full overflow-hidden rounded-full shadow-[inset_0_-3px_6px_rgba(30,27,75,0.35),0_4px_12px_rgba(139,92,246,0.35)]">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {/* Base Iridescent Multi-Stop Gradient */}
            <radialGradient id="zinfell-orb-core" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#EDE9FE" />
              <stop offset="22%" stopColor="#C4B5FD" />
              <stop offset="48%" stopColor="#818CF8" />
              <stop offset="72%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4338CA" />
            </radialGradient>

            {/* Cyan / Azure Accent Radial */}
            <radialGradient id="zinfell-orb-cyan" cx="80%" cy="65%" r="55%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="60%" stopColor="#06B6D4" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>

            {/* Warm Pink / Amber Accent Radial */}
            <radialGradient id="zinfell-orb-warm" cx="20%" cy="80%" r="50%">
              <stop offset="0%" stopColor="#F472B6" stopOpacity="0.8" />
              <stop offset="55%" stopColor="#FB7185" stopOpacity="0.4" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Layer 1: Core Sphere */}
          <circle cx="50" cy="50" r="50" fill="url(#zinfell-orb-core)" />

          {/* Layer 2: Secondary Color Glows */}
          <circle cx="50" cy="50" r="50" fill="url(#zinfell-orb-cyan)" />
          <circle cx="50" cy="50" r="50" fill="url(#zinfell-orb-warm)" />
        </svg>

        {/* Tactile High-Contrast Stipple Grain Overlay 1 */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none opacity-50 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "75px 75px",
          }}
        />

        {/* Tactile Fine Grain Overlay 2 for rich velvety stipple */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none opacity-40 mix-blend-color-burn"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise2)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "55px 55px",
          }}
        />

        {/* Specular 3D Glass Light Gleam */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.15) 35%, transparent 65%)",
          }}
        />
      </div>
    </div>
  );
}

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  time: string;
  actionUrl?: string;
  actionLabel?: string;
};

const SUGGESTIONS = [
  "What services do you offer?",
  "Tell me about ZevioDesk",
  "Typical pricing & timelines",
  "How to start a project?",
];

function generateBotReply(userQuery: string): {
  text: string;
  actionUrl?: string;
  actionLabel?: string;
} {
  const q = userQuery.toLowerCase().trim();

  // ZevioDesk
  if (q.includes("zeviodesk") || q.includes("product") || q.includes("repair")) {
    return {
      text: "ZevioDesk is Zinfell's flagship SaaS product. It's a modern, all-in-one management platform built specifically for repair shops, electronics service centers, and field technicians—handling customer ticketing, real-time repair tracking, inventory, and automated invoicing.",
      actionUrl: "https://zeviodesk.com/",
      actionLabel: "Visit ZevioDesk (Live)",
    };
  }

  // Services
  if (
    q.includes("service") ||
    q.includes("web") ||
    q.includes("mobile") ||
    q.includes("app") ||
    q.includes("ai") ||
    q.includes("automation") ||
    q.includes("cloud") ||
    q.includes("design")
  ) {
    return {
      text: "Zinfell specializes in end-to-end software engineering across 4 key pillars:\n\n1. Web Applications (Next.js, React, Node.js)\n2. Mobile Apps (iOS & Android with React Native / Flutter)\n3. AI & Automation (Custom workflows, agentic AI, LLM integrations)\n4. Cloud Architecture & DevOps (AWS, GCP, CI/CD pipelines)",
      actionUrl: "/solutions",
      actionLabel: "Explore All Solutions",
    };
  }

  // Pricing & Timelines
  if (
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("budget") ||
    q.includes("pricing") ||
    q.includes("timeline") ||
    q.includes("how long")
  ) {
    return {
      text: "Every project has unique requirements, so we work on fixed-milestone pricing with zero hidden surprises. Typically, an MVP or targeted digital tool is delivered within 4 to 8 weeks. We'd love to review your scope and provide a transparent roadmap within 24 business hours.",
      actionUrl: "/contact",
      actionLabel: "Request an Estimate",
    };
  }

  // Process & Methodology
  if (
    q.includes("process") ||
    q.includes("methodology") ||
    q.includes("work") ||
    q.includes("steps")
  ) {
    return {
      text: "Our process is structured into 3 clear phases:\n\n1. Fast Technical Review (24h turnaround)\n2. Discovery & Architecture Discussion\n3. Agile Sprints with fixed deliverables & continuous client demos.",
      actionUrl: "/process",
      actionLabel: "Read Full Process",
    };
  }

  // Contact / Hire / Start
  if (
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("start") ||
    q.includes("email") ||
    q.includes("call") ||
    q.includes("quote")
  ) {
    return {
      text: "You can start directly by leaving a brief note on our contact page, or emailing us directly at support@zinfell.com. Our engineering leads respond within 24 business hours.",
      actionUrl: "/contact",
      actionLabel: "Open Contact Form",
    };
  }

  // Greetings
  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q === "good morning" ||
    q === "good evening"
  ) {
    return {
      text: "Hello! Welcome to Zinfell. I'm your interactive assistant. Are you looking to build a new web or mobile app, automate workflows with AI, or learn about our ZevioDesk platform?",
    };
  }

  // Default fallback
  return {
    text: "Thanks for asking! We design and engineer modern digital solutions, web applications, mobile platforms, and AI automation workflows. Would you like to check out our solutions, learn about ZevioDesk, or start a project consultation?",
    actionUrl: "/contact",
    actionLabel: "Talk to Our Engineers",
  };
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial-1",
      sender: "bot",
      text: "Hello! 👋 I'm Zinfell's interactive AI assistant. Whether you're exploring custom software, AI automation, or ZevioDesk, I'm here to help.",
      time: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const counterRef = useRef(1);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend ?? inputValue;
    if (!text.trim()) return;

    setHasInteracted(true);
    counterRef.current += 1;
    const msgId = `user-${counterRef.current}`;
    const userMsg: Message = {
      id: msgId,
      sender: "user",
      text: text.trim(),
      time: "Sent",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate smart agent processing time
    setTimeout(() => {
      counterRef.current += 1;
      const botId = `bot-${counterRef.current}`;
      const reply = generateBotReply(text);
      const botMsg: Message = {
        id: botId,
        sender: "bot",
        text: reply.text,
        time: "Delivered",
        actionUrl: reply.actionUrl,
        actionLabel: reply.actionLabel,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 550);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const resetChat = () => {
    counterRef.current += 1;
    setMessages([
      {
        id: `initial-${counterRef.current}`,
        sender: "bot",
        text: "Conversation reset. How can I help you today?",
        time: "Just now",
      },
    ]);
  };

  return (
    <div
      role="dialog"
      aria-label="Zinfell AI Chat Assistant"
      className={`fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6 border border-black/[0.08] bg-white shadow-[0_16px_50px_rgba(0,0,0,0.16)] backdrop-blur-xl overflow-hidden transition-[width,height,border-radius,box-shadow] duration-500 ease-[cubic-bezier(0.2,1,0.28,1)] will-change-[width,height,border-radius] ${
        isOpen
          ? "w-[min(400px,calc(100vw-2.5rem))] h-[min(520px,calc(100dvh-5rem))] rounded-[28px]"
          : "w-[162px] h-[48px] rounded-[24px] hover:shadow-[0_20px_55px_rgba(0,0,0,0.22)] cursor-pointer select-none"
      }`}
      onClick={!isOpen ? () => setIsOpen(true) : undefined}
    >
      {/* 1. MORPHING LAUNCHER PILL CONTENT (Visible when closed) */}
      <div
        className={`absolute inset-0 flex items-center gap-2.5 px-3 py-2 transition-opacity duration-200 select-none ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
        }`}
      >
        <ZinfellAiOrb size={28} isPulsing={true} />
        <span className="text-[13.5px] font-medium tracking-tight text-black whitespace-nowrap">
          Ask Zinfell AI
        </span>
      </div>

      {/* 2. EXPANDED CHAT INTERFACE (Positioned absolute so it never stretches parent container) */}
      <div
        className={`absolute inset-0 flex flex-col transition-opacity duration-200 ${
          isOpen
            ? "opacity-100 pointer-events-auto delay-100"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FDFCFC]/95 px-5 py-3.5 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <ZinfellAiOrb size={32} isPulsing={false} />
            <h3 className="text-sm font-semibold tracking-tight text-black">
              Zinfell Assistant
            </h3>
          </div>

          <div className="flex items-center gap-1">
            {/* Reset button */}
            <button
              type="button"
              onClick={resetChat}
              title="Reset conversation"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-black/5 hover:text-black cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            {/* Close button (Morphs container back to pill) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              title="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-black/5 hover:text-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 text-sm bg-[#FAF9F7]/40">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${
                m.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed text-[13.5px] ${
                  m.sender === "user"
                    ? "bg-black text-white rounded-br-xs"
                    : "bg-[#F5F3F1] text-black rounded-bl-xs whitespace-pre-line"
                }`}
              >
                {m.text}

                {/* Optional Action CTA in bot message */}
                {m.actionUrl && (
                  <div className="mt-3 pt-2.5 border-t border-black/[0.08]">
                    {m.actionUrl.startsWith("http") ? (
                      <a
                        href={m.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-black underline decoration-black/30 underline-offset-3 hover:decoration-black transition-all"
                      >
                        <span>{m.actionLabel ?? "View Link"}</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <Link
                        href={m.actionUrl}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-black underline decoration-black/30 underline-offset-3 hover:decoration-black transition-all"
                      >
                        <span>{m.actionLabel ?? "View Link"}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
              <span className="mt-1 px-1 text-[10px] text-slate-400 font-mono">
                {m.time}
              </span>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-1.5 rounded-2xl bg-[#F5F3F1] px-4 py-3 w-16">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompt Suggestions */}
        {!hasInteracted && (
          <div className="border-t border-black/[0.04] bg-[#FDFCFC] px-4 py-2.5 shrink-0">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
              Suggested questions:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((sug) => (
                <button
                  key={sug}
                  type="button"
                  onClick={() => handleSendMessage(sug)}
                  className="rounded-full bg-[#F5F3F1] px-3 py-1 text-xs text-slate-700 transition-colors hover:bg-black hover:text-white cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="border-t border-black/[0.06] bg-white p-3 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 rounded-2xl bg-[#F5F3F1] px-3.5 py-1.5 focus-within:ring-1 focus-within:ring-black"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about our work..."
              className="flex-1 bg-transparent py-1.5 text-[13px] text-black placeholder:text-slate-400 focus:outline-none"
            >
            </input>
            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-black text-white transition-all hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
          <div className="mt-2 text-center">
            <span className="text-[10.5px] text-slate-400">
              Powered by Zinfell Intelligent Core
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
