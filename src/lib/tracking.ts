declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Conversión "Clic a WhatsApp" de Google Ads, con formato 'AW-18595853330/<etiqueta>'.
 * Queda en null hasta crear la acción de conversión en Google Ads: mientras tanto
 * solo se envía el evento de GA4 y el de Meta.
 */
const GOOGLE_ADS_WHATSAPP_SEND_TO: string | null = 'AW-18595853330/QLNFCLDYmdIdEJLomKNF'

export type WhatsAppClickSource = 'boton_flotante' | 'burbuja'

/** Avisa a Meta y a Google que alguien tocó un botón para escribir por WhatsApp. */
export function trackWhatsAppClick(source: WhatsAppClickSource): void {
  window.fbq?.('track', 'Contact', { content_name: 'WhatsApp', content_category: source })
  window.gtag?.('event', 'whatsapp_click', { source })
  if (GOOGLE_ADS_WHATSAPP_SEND_TO) {
    window.gtag?.('event', 'conversion', { send_to: GOOGLE_ADS_WHATSAPP_SEND_TO })
  }
}
