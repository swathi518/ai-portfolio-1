// app/components/ChatBox.tsx  (or your chat component)
"use client";
import React, { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";

type Msg = { id: string; role: "user" | "assistant"; text: string; time: string };

const STORAGE_KEY = "ai_portfolio_chat_history_v1";
const HISTORY_LENGTH = 6; // number of messages to send as memory

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Msg[];
        setMessages(parsed);
      } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const timeNow = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  async function handleSend(e?: React.FormEvent) {
    e?.preventDefault();
    const question = input.trim();
    if (!question) return;

    const userMsg: Msg = { id: String(Date.now()) + "-u", role: "user", text: question, time: timeNow() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    // build history to send (last N messages)
    const history = [...messages, userMsg].slice(-HISTORY_LENGTH);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }), // <-- send history
      });

      if (!res.ok) throw new Error(`Server ${res.status}`);

      const data = await res.json();
      const aiText = data?.context || data?.answer || "No response.";

      const aiMsg: Msg = { id: String(Date.now()) + "-a", role: "assistant", text: aiText, time: timeNow() };
      setMessages((m) => [...m, aiMsg]);
    } catch (err: any) {
      const errMsg: Msg = { id: String(Date.now()) + "-err", role: "assistant", text: `Error: ${err.message || err}`, time: timeNow() };
      setMessages((m) => [...m, errMsg]);
    } finally {
      setLoading(false);
    }
  }
  function clearMemory() {
  localStorage.removeItem(STORAGE_KEY);
  setMessages([]);
}

  return (
    <div className="flex flex-col h-[70vh] max-w-3xl mx-auto">
      <div ref={listRef} className="flex-1 overflow-auto p-4 bg-neutral-950 rounded">
        {messages.map(m => <MessageBubble key={m.id} role={m.role} text={m.text} timestamp={m.time} />)}
        {loading && <MessageBubble role="assistant" text="" typing timestamp={timeNow()} />}
      </div>

      <form onSubmit={handleSend} className="mt-3 flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)}
               placeholder="Ask about my portfolio..."
               className="flex-1 px-4 py-2 rounded bg-neutral-900 border border-neutral-800 text-white" />
        <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 rounded text-white">Send</button>
      </form>
      <div className="flex justify-end mt-2">
      <button
        type="button"
        onClick={clearMemory}
        className="text-xs text-neutral-400 hover:text-neutral-200 transition"
      >
        Clear memory
      </button>
      </div>
    </div>
  );
}