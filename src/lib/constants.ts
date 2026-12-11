export const WHATSAPP_NUMBER = "573213806861";
export const DISPLAY_PHONE = "321 380 6861";
export const TEL_HREF = `tel:+${WHATSAPP_NUMBER}`;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    "Hola Cerrajería SuLLave.com, necesito información y cotización sobre sus servicios.";
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;
export const MICRO_EASE = [0.22, 1, 0.36, 1] as const;
