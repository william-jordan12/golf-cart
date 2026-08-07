import webpush from 'web-push';
import { getPushSubscriptions, removePushSubscription } from '@/lib/db';

let configured = false;

function configure(): boolean {
  if (configured) return true;
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT;
  if (!publicKey || !privateKey || !subject) return false;
  webpush.setVapidDetails(subject, publicKey, privateKey);
  configured = true;
  return true;
}

export async function sendPushNotification(title: string, body: string, url = '/admin/notifications'): Promise<void> {
  if (!configure()) return;
  const subs = await getPushSubscriptions();
  if (subs.length === 0) return;
  const payload = JSON.stringify({ title, body, url });
  await Promise.allSettled(
    subs.map(async (s) => {
      try {
        await webpush.sendNotification(
          { endpoint: s.endpoint, keys: s.keys as { p256dh: string; auth: string } },
          payload
        );
      } catch (err: any) {
        if (err?.statusCode === 404 || err?.statusCode === 410) {
          await removePushSubscription(s.endpoint).catch(() => {});
        }
      }
    })
  );
}
