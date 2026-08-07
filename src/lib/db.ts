import { Pool } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import type { Product, Category, SiteSettings, AdminUser, Order, Notification, ChatMessage } from '@/types';
import seedProducts from '@/data/products.json';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

let ready: Promise<void> | null = null;

function slugify(name: string): string {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function parseJson(value: unknown): any {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }
  return value;
}

export const DEFAULT_SETTINGS: Record<string, string> = {
  siteName: 'Eagle EV',
  email: 'sales@eagle-ev.com',
  phone: '+86 123 456 7890',
  whatsappNumber: '861234567890',
  whatsappText: 'Chat on WhatsApp',
  address: 'No. 1888, Global Industrial Park',
  facebook: 'https://facebook.com/eagleev',
  linkedin: 'https://linkedin.com/company/eagleev',
  visitorNotifications: 'on',
};

const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    model TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price TEXT NOT NULL DEFAULT '',
    "shortDescription" TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    images JSONB NOT NULL DEFAULT '[]',
    specs JSONB NOT NULL DEFAULT '{}',
    customization JSONB NOT NULL DEFAULT '{}',
    features JSONB NOT NULL DEFAULT '[]',
    certifications JSONB NOT NULL DEFAULT '[]',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  ALTER TABLE products ADD COLUMN IF NOT EXISTS price TEXT NOT NULL DEFAULT '';

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    "passwordHash" TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS images (
    id TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    mime TEXT NOT NULL DEFAULT 'image/jpeg',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    items JSONB NOT NULL DEFAULT '[]',
    "fullName" TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    "shippingAddress" TEXT NOT NULL,
    "billingAddress" TEXT NOT NULL,
    "paymentMethod" TEXT NOT NULL,
    "contactPreference" TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS visits (
    id SERIAL PRIMARY KEY,
    path TEXT NOT NULL DEFAULT '/',
    referrer TEXT NOT NULL DEFAULT '',
    "sessionId" TEXT NOT NULL DEFAULT '',
    ip TEXT NOT NULL DEFAULT '',
    "userAgent" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    type TEXT NOT NULL DEFAULT 'visit',
    title TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    read BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS chat_messages (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    page TEXT NOT NULL DEFAULT '',
    read BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS push_subscriptions (
    id SERIAL PRIMARY KEY,
    endpoint TEXT UNIQUE NOT NULL,
    keys JSONB NOT NULL DEFAULT '{}',
    username TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now()
  );
`;

async function seed() {
  const { rowCount: productCount } = await pool.query('SELECT 1 FROM products LIMIT 1');
  if ((productCount ?? 0) === 0) {
    for (const product of seedProducts as Product[]) {
      await pool.query(
        `INSERT INTO products (id, model, name, category, price, "shortDescription", description, image, images, specs, customization, features, certifications)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         ON CONFLICT (id) DO NOTHING`,
        [
          product.id,
          product.model,
          product.name,
          product.category,
          product.price || '',
          product.shortDescription,
          product.description,
          product.image,
          JSON.stringify(product.images),
          JSON.stringify(product.specs),
          JSON.stringify(product.customization),
          JSON.stringify(product.features),
          JSON.stringify(product.certifications),
        ]
      );
    }
  }

  const { rowCount: categoryCount } = await pool.query('SELECT 1 FROM categories LIMIT 1');
  if ((categoryCount ?? 0) === 0) {
    const names = [...new Set((seedProducts as Product[]).map((p) => p.category))];
    for (const name of names) {
      await pool.query('INSERT INTO categories (name, slug) VALUES ($1, $2) ON CONFLICT (slug) DO NOTHING', [
        name,
        slugify(name),
      ]);
    }
  }

  const { rowCount: settingsCount } = await pool.query('SELECT 1 FROM settings LIMIT 1');
  if ((settingsCount ?? 0) === 0) {
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
      await pool.query('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING', [key, value]);
    }
  }

  const { rowCount: adminCount } = await pool.query('SELECT 1 FROM admins LIMIT 1');
  if ((adminCount ?? 0) === 0) {
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const passwordHash = await bcrypt.hash(password, 10);
    await pool.query('INSERT INTO admins (username, "passwordHash") VALUES ($1, $2) ON CONFLICT (username) DO NOTHING', [
      'admin',
      passwordHash,
    ]);
  }
}

export function ensureDb(): Promise<void> {
  if (!ready) {
    ready = (async () => {
      await pool.query(SCHEMA_SQL);
      await seed();
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}

export async function query<T extends Record<string, any> = any>(text: string, params: unknown[] = []): Promise<T[]> {
  await ensureDb();
  const result = await pool.query(text, params);
  return (result.rows as T[]) ?? [];
}

export async function getProducts(): Promise<Product[]> {
  const rows = await query<any>('SELECT * FROM products ORDER BY "createdAt" ASC, id ASC');
  return rows.map((row) => ({
    id: row.id,
    model: row.model,
    name: row.name,
    category: row.category,
    price: row.price || '',
    shortDescription: row.shortDescription,
    description: row.description,
    image: row.image,
    images: parseJson(row.images) ?? [],
    specs: parseJson(row.specs) ?? {},
    customization: parseJson(row.customization) ?? {},
    features: parseJson(row.features) ?? [],
    certifications: parseJson(row.certifications) ?? [],
  }));
}

export async function getProduct(id: string): Promise<Product | null> {
  const rows = await query<any>('SELECT * FROM products WHERE id = $1', [id]);
  if (rows.length === 0) return null;
  const row = rows[0];
  return {
    id: row.id,
    model: row.model,
    name: row.name,
    category: row.category,
    price: row.price || '',
    shortDescription: row.shortDescription,
    description: row.description,
    image: row.image,
    images: parseJson(row.images) ?? [],
    specs: parseJson(row.specs) ?? {},
    customization: parseJson(row.customization) ?? {},
    features: parseJson(row.features) ?? [],
    certifications: parseJson(row.certifications) ?? [],
  };
}

export async function createProduct(product: Product): Promise<void> {
  await query(
    `INSERT INTO products (id, model, name, category, price, "shortDescription", description, image, images, specs, customization, features, certifications)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
    [
      product.id,
      product.model,
      product.name,
      product.category,
      product.price || '',
      product.shortDescription,
      product.description,
      product.image,
      JSON.stringify(product.images),
      JSON.stringify(product.specs),
      JSON.stringify(product.customization),
      JSON.stringify(product.features),
      JSON.stringify(product.certifications),
    ]
  );
}

export async function updateProduct(id: string, product: Product): Promise<void> {
  await query(
    `UPDATE products
     SET model = $1, name = $2, category = $3, price = $4, "shortDescription" = $5, description = $6, image = $7, images = $8, specs = $9, customization = $10, features = $11, certifications = $12, "updatedAt" = now()
     WHERE id = $13`,
    [
      product.model,
      product.name,
      product.category,
      product.price || '',
      product.shortDescription,
      product.description,
      product.image,
      JSON.stringify(product.images),
      JSON.stringify(product.specs),
      JSON.stringify(product.customization),
      JSON.stringify(product.features),
      JSON.stringify(product.certifications),
      id,
    ]
  );
}

export async function deleteProduct(id: string): Promise<void> {
  await query('DELETE FROM products WHERE id = $1', [id]);
}

export async function replaceAllProducts(products: Product[]): Promise<void> {
  await query('DELETE FROM products');
  await query('DELETE FROM categories');
  await query("SELECT setval(pg_get_serial_sequence('categories', 'id'), 1, false)");
  const categoryNames = [...new Set(products.map((p) => p.category).filter(Boolean))];
  for (const name of categoryNames) {
    await query('INSERT INTO categories (name, slug) VALUES ($1, $2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name', [
      name,
      slugify(name),
    ]);
  }
  for (const product of products) {
    await createProduct(product);
  }
}

export async function getCategories(): Promise<Category[]> {
  const rows = await query<any>('SELECT * FROM categories ORDER BY name ASC');
  return rows.map((row) => ({ id: row.id, name: row.name, slug: row.slug }));
}

export async function createCategory(name: string): Promise<void> {
  await query('INSERT INTO categories (name, slug) VALUES ($1, $2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name', [
    name,
    slugify(name),
  ]);
}

export async function renameCategory(id: number, name: string): Promise<void> {
  await query('UPDATE categories SET name = $1, slug = $2 WHERE id = $3', [name, slugify(name), id]);
}

export async function deleteCategory(id: number): Promise<void> {
  await query('DELETE FROM categories WHERE id = $1', [id]);
}

export function getFallbackSettings(): SiteSettings {
  return {
    siteName: DEFAULT_SETTINGS.siteName,
    email: DEFAULT_SETTINGS.email,
    phone: DEFAULT_SETTINGS.phone,
    whatsappNumber: DEFAULT_SETTINGS.whatsappNumber,
    whatsappText: DEFAULT_SETTINGS.whatsappText,
    address: DEFAULT_SETTINGS.address,
    facebook: DEFAULT_SETTINGS.facebook,
    linkedin: DEFAULT_SETTINGS.linkedin,
  };
}

export async function getSettingsMap(): Promise<Record<string, string>> {
  const rows = await query<{ key: string; value: string }>('SELECT key, value FROM settings');
  const map: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const row of rows) {
    map[row.key] = row.value;
  }
  return map;
}

export async function getSettings(): Promise<SiteSettings> {
  const map = await getSettingsMap();
  return {
    siteName: map.siteName,
    email: map.email,
    phone: map.phone,
    whatsappNumber: map.whatsappNumber,
    whatsappText: map.whatsappText,
    address: map.address,
    facebook: map.facebook,
    linkedin: map.linkedin,
  };
}

export async function updateSettings(entries: Record<string, string>): Promise<void> {
  for (const [key, value] of Object.entries(entries)) {
    await query('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value', [
      key,
      value,
    ]);
  }
}

export async function getAdminByUsername(username: string): Promise<AdminUser | null> {
  const rows = await query<AdminUser>('SELECT id, username, "passwordHash" FROM admins WHERE username = $1', [username]);
  return rows.length > 0 ? rows[0] : null;
}

export async function updateAdminPassword(username: string, passwordHash: string): Promise<void> {
  await query('UPDATE admins SET "passwordHash" = $1 WHERE username = $2', [passwordHash, username]);
}

export async function saveImage(id: string, data: string, mime: string): Promise<void> {
  await query('INSERT INTO images (id, data, mime) VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING', [id, data, mime]);
}

export async function getImage(id: string): Promise<{ data: string; mime: string } | null> {
  const rows = await query<{ data: string; mime: string }>('SELECT data, mime FROM images WHERE id = $1', [id]);
  return rows.length > 0 ? rows[0] : null;
}

export async function createOrder(order: Order): Promise<void> {
  await query(
    `INSERT INTO orders (id, items, "fullName", email, phone, "shippingAddress", "billingAddress", "paymentMethod", "contactPreference", notes, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      order.id,
      JSON.stringify(order.items),
      order.fullName,
      order.email,
      order.phone,
      order.shippingAddress,
      order.billingAddress,
      order.paymentMethod,
      order.contactPreference,
      order.notes,
      order.status,
    ]
  );
}

export async function getOrders(): Promise<Order[]> {
  const rows = await query<any>('SELECT * FROM orders ORDER BY "createdAt" DESC');
  return rows.map((row) => ({
    id: row.id,
    items: parseJson(row.items) ?? [],
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    shippingAddress: row.shippingAddress,
    billingAddress: row.billingAddress,
    paymentMethod: row.paymentMethod,
    contactPreference: row.contactPreference,
    notes: row.notes,
    status: row.status,
    createdAt: row.createdAt,
  }));
}

export async function getOrder(id: string): Promise<Order | null> {
  const rows = await query<any>('SELECT * FROM orders WHERE id = $1', [id]);
  if (rows.length === 0) return null;
  const row = rows[0];
  return {
    id: row.id,
    items: parseJson(row.items) ?? [],
    fullName: row.fullName,
    email: row.email,
    phone: row.phone,
    shippingAddress: row.shippingAddress,
    billingAddress: row.billingAddress,
    paymentMethod: row.paymentMethod,
    contactPreference: row.contactPreference,
    notes: row.notes,
    status: row.status,
    createdAt: row.createdAt,
  };
}

export async function updateOrderStatus(id: string, status: string): Promise<void> {
  await query('UPDATE orders SET status = $1 WHERE id = $2', [status, id]);
}

export interface VisitInput {
  path: string;
  referrer: string;
  sessionId: string;
  ip: string;
  userAgent: string;
}

export async function recordVisit(input: VisitInput): Promise<boolean> {
  const seen = await query<{ id: number }>('SELECT id FROM visits WHERE "sessionId" = $1 LIMIT 1', [input.sessionId]);
  if (seen.length > 0) return false;

  await query(
    'INSERT INTO visits (path, referrer, "sessionId", ip, "userAgent") VALUES ($1, $2, $3, $4, $5)',
    [input.path, input.referrer, input.sessionId, input.ip, input.userAgent]
  );

  const map = await getSettingsMap();
  if (map.visitorNotifications === 'off') return true;

  const siteName = map.siteName || 'site';
  const title = `New visitor on ${siteName}`;
  const body = `Someone visited ${input.path || '/'}${input.referrer ? ` · from ${input.referrer.slice(0, 80)}` : ''}`;
  await query('INSERT INTO notifications (type, title, body) VALUES ($1, $2, $3)', ['visit', title, body]);
  await sendPush(title, body, '/admin/notifications');
  return true;
}

async function sendPush(title: string, body: string, url: string): Promise<void> {
  try {
    const { sendPushNotification } = await import('@/lib/push');
    await sendPushNotification(title, body, url);
  } catch {}
}

export async function getNotifications(): Promise<{ notifications: Notification[]; unread: number }> {
  const rows = await query<any>('SELECT * FROM notifications ORDER BY "createdAt" DESC LIMIT 100');
  const count = await query<{ count: number }>('SELECT COUNT(*)::int AS count FROM notifications WHERE read = false');
  return {
    notifications: rows.map((r) => ({
      id: r.id,
      type: r.type,
      title: r.title,
      body: r.body,
      read: r.read,
      createdAt: r.createdAt,
    })),
    unread: count[0]?.count ?? 0,
  };
}

export async function markNotificationRead(id: number): Promise<void> {
  await query('UPDATE notifications SET read = true WHERE id = $1', [id]);
}

export async function markAllNotificationsRead(): Promise<void> {
  await query('UPDATE notifications SET read = true');
}

export async function deleteNotification(id: number): Promise<void> {
  await query('DELETE FROM notifications WHERE id = $1', [id]);
}

export async function clearNotifications(): Promise<void> {
  await query('DELETE FROM notifications');
}

export interface ChatMessageInput {
  message: string;
  page?: string;
  name?: string;
  email?: string;
}

export async function createChatMessage(input: ChatMessageInput): Promise<void> {
  await query(
    'INSERT INTO chat_messages (name, email, message, page) VALUES ($1, $2, $3, $4)',
    [input.name || '', input.email || '', input.message, input.page || '']
  );
  await query('INSERT INTO notifications (type, title, body) VALUES ($1, $2, $3)', [
    'message',
    'New chat message',
    input.message.slice(0, 240),
  ]);
  await sendPush('New chat message', input.message.slice(0, 240), '/admin/messages');
}

export async function getChatMessages(): Promise<{ messages: ChatMessage[]; unread: number }> {
  const rows = await query<any>('SELECT * FROM chat_messages ORDER BY "createdAt" DESC LIMIT 200');
  const count = await query<{ count: number }>('SELECT COUNT(*)::int AS count FROM chat_messages WHERE read = false');
  return {
    messages: rows.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      message: r.message,
      page: r.page,
      read: r.read,
      createdAt: r.createdAt,
    })),
    unread: count[0]?.count ?? 0,
  };
}

export async function markChatMessageRead(id: number): Promise<void> {
  await query('UPDATE chat_messages SET read = true WHERE id = $1', [id]);
}

export async function markAllChatMessagesRead(): Promise<void> {
  await query('UPDATE chat_messages SET read = true');
}

export async function deleteChatMessage(id: number): Promise<void> {
  await query('DELETE FROM chat_messages WHERE id = $1', [id]);
}

export async function clearChatMessages(): Promise<void> {
  await query('DELETE FROM chat_messages');
}

export interface PushSubscriptionRow {
  endpoint: string;
  keys: Record<string, string>;
  username: string;
}

export async function savePushSubscription(endpoint: string, keys: Record<string, string>, username: string): Promise<void> {
  await query(
    'INSERT INTO push_subscriptions (endpoint, keys, username) VALUES ($1, $2, $3) ON CONFLICT (endpoint) DO UPDATE SET keys = EXCLUDED.keys, username = EXCLUDED.username, "createdAt" = now()',
    [endpoint, JSON.stringify(keys), username]
  );
}

export async function removePushSubscription(endpoint: string): Promise<void> {
  await query('DELETE FROM push_subscriptions WHERE endpoint = $1', [endpoint]);
}

export async function getPushSubscriptions(): Promise<PushSubscriptionRow[]> {
  const rows = await query<any>('SELECT endpoint, keys, username FROM push_subscriptions');
  return rows.map((r) => ({ endpoint: r.endpoint, keys: parseJson(r.keys) ?? {}, username: r.username }));
}
