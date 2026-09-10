import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import faqs, { findAnswer } from "../data/faq";

const GREETING = {
  sender: "bot",
  text: "Hi! I'm here to answer quick questions about Chef Walis's services — pricing, booking, deposits, and more. Ask me anything, or tap a question below.",
};

const NOT_FOUND =
  "I don't have an answer for that yet — try one of the quick questions below, or head to the Booking page and ask directly.";

export default function ChatFAQ() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  function ask(text) {
    if (!text.trim()) return;
    const match = findAnswer(text);
    setMessages((m) => [
      ...m,
      { sender: "user", text },
      { sender: "bot", text: match ? match.answer : NOT_FOUND },
    ]);
    setInput("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    ask(input);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-4 w-[340px] max-w-[calc(100vw-3rem)] h-[480px] bg-parchment border border-char/15 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="bg-char text-parchment px-5 py-4 flex items-center justify-between">
            <div>
              <p className="font-display text-lg leading-none">Quick Questions</p>
              <p className="text-parchment/60 text-xs mt-1">Chef Walis — FAQ</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="text-parchment/70 hover:text-parchment"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 text-sm leading-relaxed ${
                  m.sender === "bot"
                    ? "bg-char/5 text-char"
                    : "bg-ember text-parchment ml-auto"
                }`}
              >
                {m.text}
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {faqs.slice(0, 4).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => ask(f.question)}
                    className="text-xs border border-char/20 text-char/70 px-3 py-1.5 hover:border-ember hover:text-ember transition-colors"
                  >
                    {f.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer / CTA */}
          <div className="px-4 py-2 border-t border-char/10">
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="text-xs text-ember hover:underline"
            >
              Skip ahead — go to Booking →
            </Link>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex border-t border-char/10">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question..."
              className="flex-1 px-4 py-3 text-sm bg-parchment text-char focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 text-ember hover:text-ember-dark"
              aria-label="Send"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open FAQ chat"
        className="w-14 h-14 bg-ember text-parchment shadow-xl flex items-center justify-center hover:bg-ember-dark transition-colors"
      >
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path
              d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
