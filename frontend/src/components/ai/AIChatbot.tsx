"use client";

import { FormEvent, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { apiAIChat } from "@/src/lib/api";
import { getAccessToken } from "@/src/lib/auth-storage";
import { useAuthStore } from "@/src/store/auth-store";

type Msg = { role: "user" | "assistant"; content: string };

export function AIChatbot() {
  const user = useAuthStore((s) => s.user);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content: "Hi! Ask me about listings, neighborhoods, or what fits your budget.",
    },
  ]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const token = getAccessToken();
    if (!token || !user) {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Please sign in to chat with the AI assistant." },
      ]);
      return;
    }
    const userMsg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const history = messages.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      }));
      const res = await apiAIChat(userMsg, token, history);
      setMessages((m) => [...m, { role: "assistant", content: res.reply }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: err instanceof Error ? err.message : "Chat failed.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-stone-900 text-white shadow-xl hover:bg-stone-800"
        aria-label="Open AI chat"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[420px] w-[min(100vw-2rem,360px)] flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl">
          <div className="flex items-center gap-2 border-b border-stone-200 bg-stone-950 px-4 py-3 text-white">
            <Bot className="h-4 w-4 text-emerald-400" />
            <div>
              <p className="text-sm font-bold">Property AI Assistant</p>
              <p className="text-[11px] text-stone-400">Powered by Gemini</p>
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                  m.role === "user"
                    ? "ml-auto bg-stone-900 text-white"
                    : "bg-stone-100 text-stone-800"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <p className="text-xs text-stone-400">Assistant is typing…</p>
            )}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2 border-t border-stone-200 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about properties…"
              className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-stone-900"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-stone-900 p-2 text-white disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
