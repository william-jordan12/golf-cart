'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Notification } from '@/types';

interface ToastState {
  id: number;
  title: string;
  body: string;
  extra?: number;
}

export default function AdminNotificationCenter() {
  const router = useRouter();
  const [toast, setToast] = useState<ToastState | null>(null);
  const prevUnread = useRef<number | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastShownId = useRef<number | null>(null);

  const showToast = useCallback((n: Notification, extra?: number) => {
    if (lastShownId.current === n.id) return;
    lastShownId.current = n.id;

    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: n.id, title: n.title || 'New visitor', body: n.body || '', extra });
    toastTimer.current = setTimeout(() => setToast(null), 8000);

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(n.title || 'New visitor', { body: n.body || '' });
      } catch {}
    }
  }, []);

  const fetchUnread = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/notifications', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const unread = data.unread || 0;
      const notifications: Notification[] = data.notifications || [];

      window.dispatchEvent(new CustomEvent('admin:unread', { detail: unread }));

      const prev = prevUnread.current;
      prevUnread.current = unread;

      if (prev !== null && unread > prev) {
        const latest = notifications.find((n) => !n.read) || notifications[0];
        if (latest) {
          const delta = unread - prev;
          showToast(latest, delta > 1 ? delta : undefined);
        }
      }
    } catch {}
  }, [showToast]);

  useEffect(() => {
    fetchUnread();
    const interval = setInterval(fetchUnread, 10000);

    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }

    window.addEventListener('focus', fetchUnread);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', fetchUnread);
    };
  }, [fetchUnread]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm">
      <div className="bg-white rounded-xl shadow-2xl border border-emerald-200 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-800">{toast.title}</p>
            <p className="text-sm text-slate-600 break-words">{toast.body}</p>
            {toast.extra && <p className="text-xs text-emerald-700 font-medium mt-0.5">+{toast.extra} more new visitor{toast.extra === 1 ? '' : 's'}</p>}
          </div>
          <div className="flex flex-col gap-1 shrink-0">
            <button
              onClick={() => router.push('/admin/notifications')}
              className="text-xs font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg px-2.5 py-1 transition-colors"
            >
              View
            </button>
            <button
              onClick={() => setToast(null)}
              className="text-xs text-slate-400 hover:text-slate-600 font-medium"
              aria-label="Dismiss"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
