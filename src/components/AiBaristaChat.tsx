import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Coffee,
  RotateCcw,
  Volume2
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export const AiBaristaChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi there! I'm Leafy ☕, GreenLeaf's Virtual Barista. What flavor profile or coffee drink are you craving today?",
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Recommend a coffee pairing',
    'What are your vegan options?',
    'What is your most popular pastry?',
    'Are dogs allowed on the patio?',
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-barista', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          conversationHistory: newHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await response.json();
      const assistantReply = data.reply || "I'd love to help you choose a drink! Try our Cold Brew or Avocado Toast!";

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: assistantReply,
        },
      ]);
    } catch (error) {
      console.error('AI Barista error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: "I'm having a quick coffee break! Feel free to check out our full menu or order online below.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-3 rounded-full bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-xs shadow-2xl shadow-emerald-950/50 flex items-center gap-2.5 transition-all transform hover:scale-105"
          aria-label="Open AI Barista Chat Assistant"
        >
          <div className="w-7 h-7 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-extrabold">
            ☕
          </div>
          <div className="text-left hidden sm:block">
            <span className="block font-bold text-xs">Ask Leafy (AI Barista)</span>
            <span className="block text-[10px] text-amber-200">Recommendations &amp; Menu Help</span>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-96 bg-white rounded-3xl shadow-2xl border border-stone-200 flex flex-col h-[500px] overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#1b431e] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center font-bold text-lg">
                ☕
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Leafy • AI Barista</h4>
                <p className="text-[10px] text-emerald-200">GreenLeaf Virtual Assistant</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-stone-300 hover:text-white rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAFAFA] text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2 items-start ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-700 text-amber-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-1">
                    ☕
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#2E7D32] text-white rounded-tr-none'
                      : 'bg-white text-stone-800 border border-stone-200 shadow-sm rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 items-center text-stone-400 text-xs italic">
                <div className="w-6 h-6 rounded-full bg-emerald-700 text-amber-300 flex items-center justify-center font-bold text-[10px]">
                  ☕
                </div>
                <span>Leafy is brewing an answer...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="p-2 bg-white border-t border-stone-100 flex gap-1.5 overflow-x-auto text-[11px] scrollbar-none">
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                onClick={() => sendMessage(qp)}
                className="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-[#2E7D32] font-medium whitespace-nowrap transition-colors shrink-0"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t border-stone-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask about coffee, pastries, allergens..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="p-2 rounded-xl bg-[#2E7D32] text-white font-bold disabled:opacity-50 hover:bg-[#236328] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
