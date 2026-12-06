import { WHATSAPP_INVITATION_MESSAGE } from "./constants";

export function buildInvitationShareText(invitationUrl?: string): string {
  if (!invitationUrl) {
    return WHATSAPP_INVITATION_MESSAGE;
  }
  return `${WHATSAPP_INVITATION_MESSAGE}\n\nDigital Invitation:\n${invitationUrl}`;
}

export function buildWhatsAppShareUrl(invitationUrl?: string): string {
  const text = buildInvitationShareText(invitationUrl);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function triggerNativeShare(
  invitationUrl: string
): Promise<"shared" | "unsupported" | "cancelled"> {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function") {
    return "unsupported";
  }

  try {
    await navigator.share({
      title: "Nikah & Valima Invitation | Mohammed Attaulla & Amera Hiba Shadmani",
      text: WHATSAPP_INVITATION_MESSAGE,
      url: invitationUrl,
    });
    return "shared";
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return "cancelled";
    }
    return "unsupported";
  }
}

export async function copyToClipboard(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below when Clipboard API is restricted
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}
