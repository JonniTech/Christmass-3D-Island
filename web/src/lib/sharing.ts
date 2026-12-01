export function buildWhatsAppShareUrl(
  recipientName: string,
  senderName: string,
  wishUrl: string
): string {
  const fromPart = senderName ? ` kutoka kwa *${senderName}*` : "";
  const text = `🎄🎁 Heri ya Krismasi, *${recipientName}*! Una zawadi maalum ya Krismasi${fromPart} hapa Christmas Island. Gusa hii link ufungue zawadi yako:\n${wishUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback below
    }
  }
  if (typeof document !== "undefined") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}
