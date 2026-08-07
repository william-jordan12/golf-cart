'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ChatMessage } from '@/types';

function timeAgo(iso: string): string {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

export default function MessagesManager() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/messages');
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
        setUnread(data.unread || 0);
        window.dispatchEvent(new CustomEvent('admin:msgUnread', { detail: data.unread || 0 }));
      }
    } catch {}
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 10000);
    return () => clearInterval(timer);
  }, [refresh]);

  const act = async (method: string, body: Record<string, unknown>) => {
    await fetch('/api/admin/messages', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    refresh();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Messages</h1>
          <p className="text-sm text-slate-500 mt-1">
            Messages sent from the chat widget on your site.
            {unread > 0 ? ` ${unread} unread message${unread === 1 ? '' : 's'}.` : ''}
          </p>
        </div>
        <div className="flex gap-2">
          {unread > 0 && (
            <button
              onClick={() => act('PUT', { markAllRead: true })}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Mark all read
            </button>
          )}
          {messages.length > 0 && (
            <button
              onClick={() => act('DELETE', { clearAll: true })}
              className="bg-white hover:bg-slate-50 text-red-600 text-sm font-medium px-4 py-2 rounded-lg border border-red-200 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading...</p>
      ) : messages.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <p className="text-slate-500">No messages yet. When a visitor sends a message in the chat widget, it&apos;ll appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`bg-white rounded-xl border p-4 flex items-start gap-3 ${
                m.read ? 'border-slate-200 opacity-70' : 'border-emerald-200'
              }`}
            >
              <div
                className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${m.read ? 'bg-slate-300' : 'bg-emerald-500'}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className={`text-sm font-semibold ${m.read ? 'text-slate-600' : 'text-slate-800'}`}>{m.message.slice(0, 80)}{m.message.length > 80 ? '…' : ''}</p>
                  {!m.read && (
                    <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                      New
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mt-1 break-words">{m.message}</p>
                <div className="flex items-center gap-3 flex-wrap mt-2 text-xs text-slate-400">
                  <span>{m.page || 'unknown page'}</span>
                  {m.name && <span>· {m.name}</span>}
                  {m.email && <span>· {m.email}</span>}
                  <span>· {timeAgo(m.createdAt)}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                {!m.read && (
                  <button
                    onClick={() => act('PUT', { id: m.id })}
                    className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                  >
                    Mark read
                  </button>
                )}
                <button onClick={() => act('DELETE', { id: m.id })} className="text-xs text-red-500 hover:text-red-600 font-medium">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
