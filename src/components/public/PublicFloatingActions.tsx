"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface ChatAction {
  label: string;
  url: string;
  description?: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: ChatAction[];
}

const QUICK_PROMPTS = [
  "What services do you offer?",
  "Website pricing",
  "Show me your projects",
  "Verify a certificate",
];

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function PublicFloatingActions() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm the **ShriDev Freelance** assistant. Ask me about our services, packages, projects, careers, contact details, or certificate verification!",
      actions: [
        { label: "Open Our Services", url: "/offering" },
        { label: "Open Contact Us", url: "/contact-us" },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  const sendMessage = async (textToSend?: string) => {
    const queryText = (textToSend ?? input).trim();
    if (!queryText || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: queryText,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/public/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: queryText }),
      });
      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: data.reply || "How else can I help you today?",
        actions: Array.isArray(data.actions) ? data.actions : [],
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Sorry, something went wrong. You can reach us at info@shridevfreelance.online or +91 7045332855.",
          actions: [{ label: "Open Contact Us", url: "/contact-us" }],
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleOpenPage = (url: string) => {
    setOpen(false);
    router.push(url);
  };

  return (
    <>
      <style>{`
        @keyframes shridevBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }
        @keyframes shridevChatPop {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .shridev-fab-stack {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 1050;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 11px;
        }
        .shridev-fab-stack .fab-item {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 21px;
          color: #ffffff !important;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.25);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
        }
        .shridev-fab-stack .fab-item:hover {
          transform: translateY(-3px) scale(1.06);
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.35);
        }
        .shridev-fab-whatsapp {
          background: #25D366;
        }
        .shridev-fab-call {
          background: #1E2436;
          border: 2px solid #2A757B !important;
        }
        .shridev-fab-email {
          background: #2A757B;
        }
        .shridev-fab-chatbot {
          background: linear-gradient(135deg, #1E2436 0%, #2A757B 100%);
          border: 2px solid rgba(255, 255, 255, 0.3) !important;
        }
        .shridev-doubt-bubble {
          position: relative;
          background: #ffffff;
          color: #1E2436;
          font-family: var(--montserrat), sans-serif;
          font-size: 12px;
          font-weight: 700;
          padding: 9px 14px;
          border-radius: 16px 16px 4px 16px;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.22);
          border: 1px solid rgba(42, 117, 123, 0.18);
          white-space: nowrap;
          cursor: pointer;
          animation: shridevBounce 1.7s ease-in-out infinite;
          margin-bottom: 2px;
        }
        .shridev-doubt-bubble::after {
          content: "";
          position: absolute;
          right: 16px;
          bottom: -7px;
          width: 12px;
          height: 12px;
          background: #ffffff;
          border-right: 1px solid rgba(42, 117, 123, 0.18);
          border-bottom: 1px solid rgba(42, 117, 123, 0.18);
          transform: rotate(45deg);
        }
        .shridev-chat-panel {
          position: fixed;
          right: 20px;
          bottom: 84px;
          z-index: 1060;
          width: min(370px, calc(100vw - 32px));
          height: min(520px, calc(100vh - 120px));
          background: #ffffff;
          border-radius: 22px;
          border: 1px solid rgba(42, 117, 123, 0.22);
          box-shadow: 0 24px 64px rgba(15, 23, 42, 0.28);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: shridevChatPop 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          font-family: var(--montserrat), sans-serif;
        }
      `}</style>

      {/* AI Chat Drawer */}
      {open && (
        <div className="shridev-chat-panel" role="dialog" aria-label="ShriDev AI Assistant">
          {/* Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #1E2436 0%, #2A757B 100%)",
              color: "#ffffff",
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                }}
              >
                <i className="bi bi-robot"></i>
              </div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.2 }}>
                  ShriDev Assistant
                </div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)" }}>
                  Ask about services, projects &amp; more
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Chat"
              style={{
                background: "rgba(255,255,255,0.14)",
                border: "none",
                color: "#ffffff",
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i className="bi bi-x-lg" style={{ fontSize: "13px" }}></i>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              background: "#F5F8F8",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: msg.role === "user" ? "flex-end" : "flex-start",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    maxWidth: "86%",
                    padding: "11px 14px",
                    borderRadius:
                      msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    background: msg.role === "user" ? "#2A757B" : "#ffffff",
                    color: msg.role === "user" ? "#ffffff" : "#1E2436",
                    fontSize: "13px",
                    lineHeight: 1.55,
                    whiteSpace: "pre-line",
                    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.06)",
                    border:
                      msg.role === "user" ? "none" : "1px solid rgba(42, 117, 123, 0.12)",
                  }}
                >
                  {renderFormattedText(msg.text)}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", maxWidth: "90%" }}>
                    {msg.actions.map((act, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleOpenPage(act.url)}
                        style={{
                          background: "#1E2436",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "999px",
                          padding: "7px 13px",
                          fontSize: "11.5px",
                          fontWeight: 600,
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          transition: "background 0.2s ease",
                        }}
                      >
                        <span>{act.label}</span>
                        <i className="bi bi-box-arrow-up-right" style={{ fontSize: "10px" }}></i>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div
                style={{
                  alignSelf: "flex-start",
                  background: "#ffffff",
                  color: "#525B70",
                  padding: "10px 14px",
                  borderRadius: "16px 16px 16px 4px",
                  fontSize: "12px",
                  border: "1px solid rgba(42, 117, 123, 0.12)",
                }}
              >
                Thinking...
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div
            style={{
              padding: "8px 12px",
              background: "#ffffff",
              borderTop: "1px solid #eef2f6",
              display: "flex",
              gap: "6px",
              overflowX: "auto",
            }}
          >
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                style={{
                  flexShrink: 0,
                  background: "#F5F8F8",
                  color: "#2A757B",
                  border: "1px solid rgba(42, 117, 123, 0.22)",
                  borderRadius: "999px",
                  padding: "5px 11px",
                  fontSize: "11px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 12px",
              background: "#ffffff",
              borderTop: "1px solid #e2e8f0",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              style={{
                flex: 1,
                border: "1px solid #cbd5e1",
                borderRadius: "999px",
                padding: "9px 14px",
                fontSize: "13px",
                color: "#1E2436",
                outline: "none",
                background: "#F8FAFC",
              }}
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                border: "none",
                background: "#2A757B",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: sending ? "wait" : "pointer",
                opacity: !input.trim() ? 0.5 : 1,
              }}
            >
              <i className="bi bi-send-fill" style={{ fontSize: "14px" }}></i>
            </button>
          </form>
        </div>
      )}

      {/* Floating Quick Buttons (WhatsApp, Call, Email) + AI Chatbot */}
      <div className="shridev-fab-stack">
        <a
          href="https://wa.me/917045332855?text=Hi%20ShriDev%20Freelance%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp ShriDev Freelance"
          className="fab-item shridev-fab-whatsapp"
        >
          <i className="bi bi-whatsapp"></i>
        </a>

        <a
          href="tel:+917045332855"
          aria-label="Call +91 7045332855"
          title="Call +91 7045332855"
          className="fab-item shridev-fab-call"
        >
          <i className="bi bi-telephone-fill"></i>
        </a>

        <a
          href="mailto:info@shridevfreelance.online"
          aria-label="Email info@shridevfreelance.online"
          title="Email info@shridevfreelance.online"
          className="fab-item shridev-fab-email"
        >
          <i className="bi bi-envelope-fill"></i>
        </a>

        {/* Homepage bouncing message bubble above chatbot */}
        {isHome && !open && (
          <div
            className="shridev-doubt-bubble"
            onClick={() => setOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setOpen(true);
            }}
          >
            If any doubts, ask me!
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open AI Assistant"
          title="Ask ShriDev Assistant"
          className="fab-item shridev-fab-chatbot"
        >
          <i className={`bi ${open ? "bi-x-lg" : "bi-chat-dots-fill"}`}></i>
        </button>
      </div>
    </>
  );
}
