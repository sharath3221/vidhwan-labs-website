"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  RefreshCw,
  Trash2,
  BrainCircuit,
  ArrowUpRight,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  sources?: string[];
}

const SUGGESTED_QUESTIONS = [
  "What does Vidhwan Techno Solution do?",
  "Tell me about Vidhwan Labs.",
  "What training programmes do you offer?",
  "What AI solutions do you develop?",
  "Tell me about your HR consulting services.",
  "How can my institution collaborate with you?",
];

export const AiChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadData, setLeadData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interestCategory: "AI Solutions",
    consent: true,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize unique anonymous visitor ID
  useEffect(() => {
    let vid = localStorage.getItem("vidhwan_visitor_id");
    if (!vid) {
      vid = "v_" + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
      localStorage.setItem("vidhwan_visitor_id", vid);
    }
    setVisitorId(vid);

    // Initial welcome message
    setMessages([
      {
        id: "welcome-msg",
        role: "assistant",
        text: "Hello! Welcome to Vidhwan Techno Solution. I'm your AI assistant. I can help you explore our AI solutions, student training programmes, HR consulting services and Vidhwan Labs. What would you like to know?",
      },
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: "u_" + Date.now(),
      role: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          visitorId,
          conversationId,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        if (data.conversationId) {
          setConversationId(data.conversationId);
        }

        const botMsg: ChatMessage = {
          id: "b_" + Date.now(),
          role: "assistant",
          text: data.reply,
          sources: data.sources,
        };

        setMessages((prev) => [...prev, botMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: "err_" + Date.now(),
            role: "assistant",
            text: "I encountered a momentary issue accessing the knowledge base. Please try asking again or visit our Contact Us page.",
          },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + Date.now(),
          role: "assistant",
          text: "Network connection error. Please verify your connection or reach out through our Contact page.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome-msg-" + Date.now(),
        role: "assistant",
        text: "Conversation refreshed. How may I assist you with Vidhwan's programmes, AI platforms, or consulting services?",
      },
    ]);
    setConversationId(null);
    setShowLeadForm(false);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/chat/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...leadData,
          conversationId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeadSubmitted(true);
        setTimeout(() => {
          setShowLeadForm(false);
          setLeadSubmitted(false);
          setMessages((prev) => [
            ...prev,
            {
              id: "lead-confirm-" + Date.now(),
              role: "assistant",
              text: "Thank you! Your contact request has been noted. A representative from our team will reach out with detailed information.",
            },
          ]);
        }, 1500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {/* Floating Widget Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-brand-cyan to-brand-blue text-midnight-950 rounded-full shadow-2xl hover:brightness-110 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-cyan group"
          aria-label="Open Vidhwan AI Assistant"
        >
          <div className="relative">
            <BrainCircuit className="w-5 h-5 text-midnight-950 animate-pulse-subtle" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full" />
          </div>
          <span className="text-xs font-display font-bold tracking-tight pr-1">
            Vidhwan AI Assistant
          </span>
        </button>
      )}

      {/* Slide-out Interactive Chat Window */}
      {isOpen && (
        <div
          className="fixed bottom-4 right-4 z-50 w-[95vw] sm:w-[420px] h-[580px] max-h-[85vh] bg-midnight-950/95 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Vidhwan AI Assistant Chat"
        >
          {/* Header */}
          <div className="p-4 bg-midnight-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-blue/20 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-white">Vidhwan AI Assistant</h3>
                  <Badge variant="cyan" size="sm" dot>
                    Official
                  </Badge>
                </div>
                <p className="text-[10px] text-slate-400">
                  Verified knowledge base • Vidhwan Techno Solution
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearChat}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Close chat"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-brand-cyan text-midnight-950 font-medium rounded-br-xs"
                      : "bg-midnight-900 border border-slate-800 text-slate-200 rounded-bl-xs"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Sources tag if available */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-brand-cyan" />
                      <span>Source: {msg.sources.join(", ")}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 p-3 bg-midnight-900 border border-slate-800 rounded-2xl max-w-[70%] text-slate-400 text-xs">
                <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-spin" />
                <span>Consulting verified knowledge base...</span>
              </div>
            )}

            {/* Optional Lead Capture Prompt Button */}
            {!showLeadForm && messages.length > 2 && (
              <div className="pt-2 text-center">
                <button
                  onClick={() => setShowLeadForm(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-[11px] text-brand-cyan hover:bg-brand-cyan/20 transition-colors"
                >
                  <UserCheck className="w-3 h-3" />
                  <span>Request our team to contact you</span>
                </button>
              </div>
            )}

            {/* In-Chat Lead Form Modal Drawer */}
            {showLeadForm && (
              <div className="p-4 rounded-2xl bg-midnight-900 border border-brand-cyan/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-brand-cyan" />
                    Request Advisory Follow-up
                  </span>
                  <button
                    onClick={() => setShowLeadForm(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>

                {leadSubmitted ? (
                  <div className="text-center py-3 text-emerald-400 text-xs font-medium">
                    ✓ Request Received! Connecting you with an advisor.
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-2">
                    <input
                      type="text"
                      placeholder="Your Full Name *"
                      required
                      value={leadData.fullName}
                      onChange={(e) => setLeadData({ ...leadData, fullName: e.target.value })}
                      className="w-full px-3 py-1.5 bg-midnight-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
                    />
                    <input
                      type="email"
                      placeholder="Email Address *"
                      required
                      value={leadData.email}
                      onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                      className="w-full px-3 py-1.5 bg-midnight-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number (Optional)"
                      value={leadData.phone}
                      onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                      className="w-full px-3 py-1.5 bg-midnight-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
                    />
                    <select
                      value={leadData.interestCategory}
                      onChange={(e) => setLeadData({ ...leadData, interestCategory: e.target.value })}
                      className="w-full px-3 py-1.5 bg-midnight-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-brand-cyan"
                    >
                      <option value="AI Solutions">AI Solutions</option>
                      <option value="Student Training">Student Training</option>
                      <option value="HR Consulting">HR Consulting</option>
                      <option value="Partnership">Partnership</option>
                    </select>

                    <label className="flex items-center gap-2 text-[10px] text-slate-400 pt-1">
                      <input
                        type="checkbox"
                        checked={leadData.consent}
                        onChange={(e) => setLeadData({ ...leadData, consent: e.target.checked })}
                        className="rounded border-slate-700 text-brand-cyan"
                      />
                      <span>I consent to be contacted regarding this enquiry.</span>
                    </label>

                    <Button type="submit" variant="primary" size="sm" className="w-full mt-2">
                      Submit Request
                    </Button>
                  </form>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Question Chips */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 border-t border-slate-800/80 bg-midnight-950 flex gap-1.5 overflow-x-auto scrollbar-none">
              {SUGGESTED_QUESTIONS.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="px-2.5 py-1 rounded-full bg-midnight-900 border border-slate-800 text-[10px] text-slate-300 hover:text-brand-cyan hover:border-brand-cyan/40 whitespace-nowrap transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-midnight-900 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about AI platforms, L&D, HR consulting..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-midnight-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-cyan focus:border-brand-cyan"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2 rounded-xl bg-brand-cyan text-midnight-950 hover:bg-brand-cyan-light disabled:opacity-40 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
