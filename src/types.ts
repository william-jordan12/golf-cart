export interface ProductSpecs {
  passengerCapacity: number;
  motorPower: string;
  batteryType: string;
  batteryCapacity: string;
  maxSpeed: string;
  range: string;
  dimensions: string;
  loadCapacity: string;
  controller: string;
  brakingSystem: string;
  chargingTime: string;
}

export interface ProductCustomization {
  colors: string[];
  enclosed: boolean;
  solarRoof: boolean;
  cargoBox: boolean;
}

export interface Product {
  id: string;
  model: string;
  name: string;
  category: string;
  price: string;
  shortDescription: string;
  description: string;
  image: string;
  images: string[];
  specs: ProductSpecs;
  customization: ProductCustomization;
  features: string[];
  certifications: string[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface SiteSettings {
  siteName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappText: string;
  address: string;
  facebook: string;
  linkedin: string;
}

export interface Notification {
  id: number;
  type: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  page: string;
  read: boolean;
  createdAt: string;
}

export interface AdminUser {
  id: number;
  username: string;
  passwordHash: string;
}

export interface OrderItem {
  productId: string;
  model: string;
  name: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  fullName: string;
  email: string;
  phone: string;
  shippingAddress: string;
  billingAddress: string;
  paymentMethod: string;
  contactPreference: string;
  notes: string;
  status: string;
  createdAt: string;
}

export const PAYMENT_METHODS = [
  'Cash App',
  'PayPal',
  'Venmo',
  'Zelle',
  'Bitcoin',
  'Apple Pay',
  'Chime',
  'Bank Transfer',
  'Cryptocurrency (General)',
  'Wire Transfer',
] as const;

export const CONTACT_PREFERENCES = ['WhatsApp', 'Email'] as const;

export const ORDER_STATUSES = ['new', 'contacted', 'completed', 'cancelled'] as const;
