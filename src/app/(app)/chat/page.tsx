'use client';

import { type FormEvent, useRef, useState } from 'react';

type Message = { role: 'user' | 'assistant'; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  async function send(e?: FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: 'user', content: text };
    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, { role: 'assistant', content: '' }]);
    setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextHistory }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const err = await res.text().catch(() => 'erreur inconnue');
        setMessages([
          ...nextHistory,
          { role: 'assistant', content: `[erreur ${res.status}] ${err}` },
        ]);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...nextHistory, { role: 'assistant', content: acc }]);
      }
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        setMessages([
          ...nextHistory,
          { role: 'assistant', content: `[erreur reseau] ${err.message}` },
        ]);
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
          <h1 className="text-2xl font-semibold tracking-tight">AVA — POC chat</h1>
          <p className="text-sm text-neutral-500">
            Haiku 4.5 · streaming · sans persistence · dev-only
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-100"
        >
          Nouvelle conversation
        </button>
      </header>

      <section
        className="mb-4 flex-1 space-y-3 overflow-y-auto rounded-lg border border-neutral-200 bg-white p-4"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <p className="text-sm text-neutral-400">
            Dis-moi comment tu te sens aujourd'hui, ou raconte-moi ta derniere seance.
          </p>
        ) : (
          messages.map((m, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: transient POC
              key={i}
              className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
            >
              <div
                className={
                  m.role === 'user'
                    ? 'max-w-[80%] rounded-2xl rounded-br-sm bg-neutral-900 px-4 py-2 text-sm text-white'
                    : 'max-w-[80%] rounded-2xl rounded-bl-sm bg-neutral-100 px-4 py-2 text-sm text-neutral-900'
                }
              >
                {m.content || (loading && i === messages.length - 1 ? '…' : '')}
              </div>
            </div>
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
          className="flex-1 resize-none rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-40"
        >
          {loading ? '…' : 'Envoyer'}
        </button>
      </form>
    </main>
  );
}
