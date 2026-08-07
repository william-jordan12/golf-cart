'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Notification } from '@/types';

interface ToastState {
  title: string;
  body: string;
  extra?: number;
}

export default function AdminNotificationCenter() {
  const router = useRouter();
  const [toast, setToast] = useState<ToastState | null>(null);
  const [permission, setPermission] = useState<'default' | 'granted' | 'denied'>('default');
  const [enableOpen, setEnableOpen] = useState(false);
  const prevUnread = useRef<number | null>(null);
  const didInitialSummary = useRef(false);
  const lastShownKey = useRef<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const enableNotifications = async () => {
    if (typeof Notification === 'undefined') return;
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      setEnableOpen(false);
    } catch {
      setEnableOpen(false);
    }
  };

  const showToast = useCallback((title: string, body: string, key: string, extra?: number) => {
    if (lastShownKey.current === key) return;
    lastShownKey.current = key;

    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ title: title || 'New visitor', body: body || '', extra });
    toastTimer.current = setTimeout(() => setToast(null), 9000);

    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        new Notification(title || 'New visitor', { body: body || '' });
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

      try {
        const msgRes = await fetch('/api/admin/messages', { cache: 'no-store' });
        if (msgRes.ok) {
          const msgData = await msgRes.json();
          window.dispatchEvent(new CustomEvent('admin:msgUnread', { detail: msgData.unread || 0 }));
        }
      } catch {}

      const prev = prevUnread.current;
      prevUnread.current = unread;

      if (prev === null) {
        if (unread > 0 && !didInitialSummary.current) {
          didInitialSummary.current = true;
          showToast(
            `You have ${unread} new notification${unread === 1 ? '' : 's'}`,
            'New visitor or chat activity on your site. Click View for details.',
            'initial-summary'
          );
        }
        return;
      }

      if (unread > prev) {
        const latest = notifications.find((n) => !n.read) || notifications[0];
        if (latest) {
          const delta = unread - prev;
          showToast(
            latest.title || 'New activity',
            latest.body || '',
            `live-${latest.id}`,
            delta > 1 ? delta : undefined
          );
        }
      }
    } catch {}
  }, [showToast]);

  useEffect(() => {
    if (typeof Notification !== 'undefined') {
      setPermission(Notification.permission as 'default' | 'granted' | 'denied');
    }

    fetchUnread();
    const interval = setInterval(fetchUnread, 5000);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') fetchUnread();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', fetchUnread);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', fetchUnread);
    };
  }, [fetchUnread]);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
        {permission === 'default' && !enableOpen && (
          <button
            onClick={() => setEnableOpen(true)}
            className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Enable popup notifications
          </button>
        )}
        {enableOpen && (
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-[calc(100vw-2rem)] max-w-sm p-4">
            <p className="text-sm font-semibold text-slate-800">Enable popup notifications?</p>
            <p className="text-xs text-slate-500 mt-1">Get an on-screen popup whenever a new visitor enters the site or a visitor sends a chat message. Click Allow on the browser prompt.</p>
            <div className="flex gap-2 mt-3">
              <button
                onClick={enableNotifications}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                Allow notifications
              </button>
              <button
                onClick={() => setEnableOpen(false)}
                className="text-sm text-slate-500 hover:text-slate-700 font-medium px-3 py-2"
              >
                Not now
              </button>
            </div>
          </div>
        )}
        {permission === 'denied' && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-3 py-2 shadow max-w-xs">
            Browser notifications are blocked. Allow them in your browser&apos;s site settings to get popups. The in-page
            popup still works.
          </div>
        )}
        {toast && (
          <div className="w-[calc(100vw-2rem)] max-w-sm">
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
                  {toast.extra && <p className="text-xs text-emerald-700 font-medium mt-0.5">+{toast.extra} more new notification{toast.extra === 1 ? '' : 's'}</p>}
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
        )}
      </div>
    </>
  );
}
