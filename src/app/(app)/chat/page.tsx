'use client';

import { type FormEvent, useRef, useState } from 'react';
import { toast } from 'sonner';
import { ChatBubble } from '@/components/ava/ChatBubble';
import { Button } from '@/components/ui/button';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  async function send(e?: FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: 'user', content: text, timestamp: new Date() };
    const nextHistory = [...messages, userMsg];
    const assistantPlaceholder: Message = {
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };
    setMessages([...nextHistory, assistantPlaceholder]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => 'erreur inconnue');
        toast.error(`Erreur ${res.status}`, { description: errText.slice(0, 200) });
        setMessages(nextHistory);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([
          ...nextHistory,
          {
            role: 'assistant',
            content: acc,
            timestamp: assistantPlaceholder.timestamp,
          },
        ]);
      }
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        toast.error('Erreur reseau', { description: err.message });
        setMessages(nextHistory);
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setInput('');
    setLoading(false);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col p-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-foreground">
            AVA — POC chat
          </h1>
          <p className="text-sm text-muted-foreground">
            Haiku 4.5 &middot; streaming &middot; sans persistence &middot; dev-only
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={reset}>
          Nouvelle conversation
        </Button>
      </header>

      <section
        className="mb-4 flex-1 space-y-4 overflow-y-auto rounded-md border border-border bg-card p-4"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Dis-moi comment tu te sens aujourd'hui, ou raconte-moi ta derniere seance.
          </p>
        ) : (
          messages.map((m, i) => (
            <ChatBubble
              // biome-ignore lint/suspicious/noArrayIndexKey: transient POC
              key={i}
              role={m.role === 'user' ? 'user' : 'ai'}
              content={m.content}
              timestamp={m.timestamp}
            />
          ))
        )}
      </section>

      <form onSubmit={send} className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="Ton message… (Enter pour envoyer, Shift+Enter pour saut de ligne)"
          rows={2}
          disabled={loading}
          className="flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50"
        />
        <Button type="submit" variant="primary" disabled={loading || !input.trim()}>
          {loading ? '…' : 'Envoyer'}
        </Button>
      </form>
    </main>
  );
}
