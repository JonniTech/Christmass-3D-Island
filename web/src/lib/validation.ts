import type { WishTheme } from "@/types";

const VALID_THEMES: WishTheme[] = [
  "general",
  "romantic",
  "family",
  "friends",
  "funny",
  "professional",
];

export const MAX_NAME_LENGTH = 48;
export const MAX_MESSAGE_LENGTH = 280;

export function sanitizeText(input: string, maxLength: number): string {
  return input
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function validateTheme(raw: string | null | undefined): WishTheme {
  if (!raw) return "general";
  const lower = raw.toLowerCase().trim() as WishTheme;
  return VALID_THEMES.includes(lower) ? lower : "general";
}

export function validateWishInput(params: {
  to: string;
  from?: string;
  theme?: string;
  message?: string;
}): {
  valid: boolean;
  error?: string;
  sanitized: {
    to: string;
    from: string;
    theme: WishTheme;
    message: string;
  };
} {
  const to = sanitizeText(params.to || "", MAX_NAME_LENGTH);
  const from = sanitizeText(params.from || "", MAX_NAME_LENGTH);
  const theme = validateTheme(params.theme);
  const message = sanitizeText(params.message || "", MAX_MESSAGE_LENGTH);

  if (!to) {
    return {
      valid: false,
      error: "Please enter the recipient's name.",
      sanitized: { to, from, theme, message },
    };
  }

  return {
    valid: true,
    sanitized: { to, from, theme, message },
  };
}
