import { getSiteOrigin } from "@/config/site";
import { MAX_NAME_LENGTH, sanitizeText } from "@/lib/validation";

export const CONSTANT_CHRISTMAS_MESSAGE =
  "Nakutakia Krismasi yenye furaha tele, amani ya moyo, baraka nyingi na kumbukumbu nzuri pamoja na wapendwa wako. Mungu akujalie afya njema na Mwaka Mpya wenye mafanikio makubwa!";

export function buildSimpleWishUrl(
  recipientName: string,
  senderName: string,
  originOverride?: string
): string {
  const base = (originOverride || getSiteOrigin()).replace(/\/$/, "");
  const cleanTo = sanitizeText(recipientName, MAX_NAME_LENGTH) || "Rafiki";
  const cleanFrom = sanitizeText(senderName, MAX_NAME_LENGTH);
  const query = new URLSearchParams();
  query.set("to", cleanTo);
  if (cleanFrom) {
    query.set("from", cleanFrom);
  }
  return `${base}/?${query.toString()}`;
}

export function extractWishParams(searchParams: URLSearchParams): {
  to: string | null;
  from: string | null;
} {
  const rawTo = searchParams.get("to");
  const rawFrom = searchParams.get("from");
  const to = rawTo ? sanitizeText(rawTo, MAX_NAME_LENGTH) || null : null;
  const from = rawFrom ? sanitizeText(rawFrom, MAX_NAME_LENGTH) || null : null;
  return { to, from };
}
