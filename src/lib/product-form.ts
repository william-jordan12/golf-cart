import type { Product } from '@/types';

function splitList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function toBool(value: unknown): boolean {
  return value === true || value === 'true' || value === 'on' || value === '1';
}

function slugify(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '').slice(0, 40) || `p${Date.now()}`;
}

export function buildProductFromForm(body: Record<string, any>, existingId?: string): Product {
  const model = String(body.model || '').trim();
  return {
    id: existingId || slugify(model || body.name || ''),
    model,
    name: String(body.name || '').trim(),
    category: String(body.category || '').trim(),
    price: String(body.price || '').trim(),
    shortDescription: String(body.shortDescription || '').trim(),
    description: String(body.description || '').trim(),
    image: String(body.image || '/images/placeholder-ev.svg').trim(),
    images: splitList(body.images),
    specs: {
      passengerCapacity: Number(body.passengerCapacity) || 2,
      motorPower: String(body.motorPower || '').trim(),
      batteryType: String(body.batteryType || '').trim(),
      batteryCapacity: String(body.batteryCapacity || '').trim(),
      maxSpeed: String(body.maxSpeed || '').trim(),
      range: String(body.range || '').trim(),
      dimensions: String(body.dimensions || '').trim(),
      loadCapacity: String(body.loadCapacity || '').trim(),
      controller: String(body.controller || '').trim(),
      brakingSystem: String(body.brakingSystem || '').trim(),
      chargingTime: String(body.chargingTime || '').trim(),
    },
    customization: {
      colors: splitList(body.colors),
      enclosed: toBool(body.enclosed),
      solarRoof: toBool(body.solarRoof),
      cargoBox: toBool(body.cargoBox),
    },
    features: splitList(body.features),
    certifications: splitList(body.certifications),
  };
}

export function productToForm(product: Product): Record<string, any> {
  return {
    name: product.name,
    model: product.model,
    category: product.category,
    price: product.price,
    shortDescription: product.shortDescription,
    description: product.description,
    image: product.image,
    images: product.images.join(', '),
    passengerCapacity: product.specs.passengerCapacity,
    motorPower: product.specs.motorPower,
    batteryType: product.specs.batteryType,
    batteryCapacity: product.specs.batteryCapacity,
    maxSpeed: product.specs.maxSpeed,
    range: product.specs.range,
    dimensions: product.specs.dimensions,
    loadCapacity: product.specs.loadCapacity,
    controller: product.specs.controller,
    brakingSystem: product.specs.brakingSystem,
    chargingTime: product.specs.chargingTime,
    colors: product.customization.colors.join(', '),
    enclosed: product.customization.enclosed,
    solarRoof: product.customization.solarRoof,
    cargoBox: product.customization.cargoBox,
    features: product.features.join(', '),
    certifications: product.certifications.join(', '),
  };
}
