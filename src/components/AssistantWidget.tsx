import { useState, useRef, useEffect, type FormEvent } from 'react';
import { MessageSquare, X, Send, MessageCircle, Loader2, FileText } from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  trackEvent,
  type Lang,
} from '../config/siteConfig';
import { TRANSLATIONS } from '../data/translations';

interface AssistantWidgetProps {
  lang: Lang;
  onOpenQuote: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export function AssistantWidget({ lang, onOpenQuote }: AssistantWidgetProps) {
  const t = TRANSLATIONS[lang];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: t.assistant.welcome },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: TRANSLATIONS[lang].assistant.welcome }]);
  }, [lang]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextHistory: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: nextHistory.slice(-6),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Assistant unavailable');
      }

      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply! }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: t.assistant.errorFallback },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const waUrl = buildWhatsAppUrl(
    lang === 'ar'
      ? `مرحباً ${SITE_CONFIG.brandName}، أرغب في استشارة تقنية حول آلات CNC / الليزر.`
      : `Bonjour ${SITE_CONFIG.brandName}, je souhaite échanger avec un ingénieur à Casablanca.`
  );

  return (
    <div className="fixed bottom-5 end-5 z-40 print:hidden">
      {open ? (
        <div className="w-[340px] sm:w-[390px] bg-white border border-black/15 rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[560px]">
          {/* Drawer Header */}
          <div className="bg-[#0F1115] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold truncate">
                {t.assistant.title}
              </p>
              <p className="text-[11px] text-[#FACC15] truncate">
                {t.assistant.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="w-8 h-8 inline-flex items-center justify-center rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F9FA] text-sm">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[86%] rounded-lg px-3.5 py-2.5 leading-relaxed text-[13.5px] whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#0F1115] text-white'
                      : 'bg-white text-[#0F1115] border border-black/[0.08]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 bg-white border border-black/[0.08] rounded-lg px-3.5 py-2 text-xs text-[#667080]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FACC15]" />
                  <span>{lang === 'ar' ? 'جاري التحليل...' : 'Analyse en cours...'}</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick prompts on first turn */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 bg-white border-t border-black/[0.06] flex flex-wrap gap-1.5">
              {t.assistant.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="text-[11.5px] px-2.5 py-1 bg-[#F8F9FA] hover:bg-[#0F1115] hover:text-white text-[#0F1115] border border-black/10 rounded transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Action shortcuts */}
          <div className="px-4 py-2 bg-white border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'assistant_widget' })}
              className="inline-flex items-center gap-1.5 text-[#EA580C] font-medium hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.assistant.whatsappShortcut}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenQuote();
              }}
              className="inline-flex items-center gap-1 text-[#C2410C] font-medium hover:text-[#0F1115] cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{t.catalog.proformaBtn}</span>
            </button>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-black/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.placeholder}
              disabled={loading}
              className="flex-1 px-3 py-2 text-xs bg-[#F8F9FA] border border-black/12 rounded-md text-[#0F1115] placeholder:text-[#7A8494] focus:outline-none focus:border-[#FACC15]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.assistant.send}
              className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-[#0F1115] text-[#FACC15] hover:bg-[#1E232D] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#0F1115] text-white border border-[#FACC15]/45 rounded-md shadow-xl hover:bg-[#181C24] transition-colors duration-200 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-[#FACC15]" />
          <span className="text-xs font-semibold whitespace-nowrap">
            {t.assistant.buttonLabel}
          </span>
        </button>
      )}
    </div>
  );
}
