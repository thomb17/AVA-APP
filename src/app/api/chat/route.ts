import { NextResponse } from 'next/server';
import { getAnthropicClient } from '@/lib/ai/client';
import { AVA_MODEL_DEFAULT, AVA_SYSTEM_PROMPT_V1 } from '@/lib/ai/prompts/ava-main';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type ChatMessage = { role: 'user' | 'assistant'; content: string };

function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

function isValidMessage(msg: unknown): msg is ChatMessage {
  if (typeof msg !== 'object' || msg === null) return false;
  const m = msg as Record<string, unknown>;
  return (
    (m.role === 'user' || m.role === 'assistant') &&
    typeof m.content === 'string' &&
    m.content.length > 0
  );
}

export async function POST(req: Request) {
  if (isProduction()) {
    return NextResponse.json({ error: 'POC endpoint disabled in production' }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return NextResponse.json({ error: 'messages array required' }, { status: 400 });
  }
  const messages = raw.filter(isValidMessage);
  if (messages.length === 0) {
    return NextResponse.json({ error: 'no valid messages' }, { status: 400 });
  }
  if (messages.length > 50) {
    return NextResponse.json({ error: 'max 50 messages per turn' }, { status: 413 });
  }

  const client = getAnthropicClient();
  const stream = client.messages.stream({
    model: AVA_MODEL_DEFAULT,
    max_tokens: 1024,
    system: [
      {
        type: 'text',
        text: AVA_SYSTEM_PROMPT_V1,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'stream error';
        controller.enqueue(encoder.encode(`\n\n[erreur stream : ${message}]`));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.controller.abort();
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
