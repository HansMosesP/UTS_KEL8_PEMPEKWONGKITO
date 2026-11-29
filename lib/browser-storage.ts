import type { CartItem, MenuItem, Notification, Order, User } from "./types";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isOrderItem(value: unknown): value is Order["items"][number] {
  return (
    isRecord(value) &&
    isNumber(value.id) &&
    typeof value.name === "string" &&
    isNumber(value.price) &&
    isNumber(value.qty) &&
    value.qty > 0
  );
}

export function isMenuItem(value: unknown): value is MenuItem {
  return (
    isRecord(value) &&
    isNumber(value.id) &&
    typeof value.name === "string" &&
    isNumber(value.price) &&
    typeof value.img === "string" &&
    typeof value.desc === "string"
  );
}

export function isCartItem(value: unknown): value is CartItem {
  return isMenuItem(value) && isOrderItem(value);
}

export function isUser(value: unknown): value is User {
  return (
    isRecord(value) &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    (value.role === "admin" || value.role === "customer")
  );
}

export function isOrder(value: unknown): value is Order {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.userEmail === "string" &&
    typeof value.userName === "string" &&
    typeof value.phone === "string" &&
    typeof value.address === "string" &&
    typeof value.city === "string" &&
    typeof value.payment === "string" &&
    typeof value.createdAt === "string" &&
    ["pending", "process", "shipped", "done", "cancel"].some(
      (status) => status === value.status,
    ) &&
    isNumber(value.subtotal) &&
    isNumber(value.ongkir) &&
    isNumber(value.total) &&
    Array.isArray(value.items) &&
    value.items.every(isOrderItem)
  );
}

export function isNotification(value: unknown): value is Notification {
  return (
    isRecord(value) &&
    isNumber(value.id) &&
    typeof value.title === "string" &&
    typeof value.body === "string" &&
    typeof value.read === "boolean" &&
    typeof value.time === "string"
  );
}

export function readValue(key: string): unknown {
  try {
    const value = localStorage.getItem(key);
    return value === null ? null : JSON.parse(value);
  } catch {
    return null;
  }
}

export function readList<T>(
  key: string,
  isItem: (item: unknown) => item is T,
  fallback: T[] = [],
): T[] {
  const value = readValue(key);
  if (!Array.isArray(value)) return fallback;
  const valid = value.filter(isItem);
  return value.length > 0 && valid.length === 0 ? fallback : valid;
}

export function normalizeImage<T extends MenuItem>(item: T): T {
  const img = item.img
    .replace(/^image\//, "/image/")
    .replace(/^\/image\/kapal-selam\.jpg$/i, "/image/kapal-Selam.jpg")
    .replace(/^\/image\/tekwan\.jpg$/i, "/image/Tekwan.jpg")
    .replace(/^\/image\/es-kacang-merah\.jpg$/i, "/image/Es-Kacang-Merah.jpg");
  return { ...item, img };
}

export function persist(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
