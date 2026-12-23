declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
}

const ADS_LEAD_FORM = 'AW-18595853330/s273CO6DssEdEJLomKNF'
const ADS_WHATSAPP = 'AW-18595853330/QLNFCLDYmdIdEJLomKNF'

export type WhatsAppClickSource = 'boton_flotante' | 'burbuja' | 'demos_cta'

/**
 * Conversión "Formulario de contacto - Lead".
 * Llamar una sola vez tras respuesta exitosa del servidor.
 * La protección contra doble disparo queda en el componente (estado sending/sent).
 */
export function trackLeadForm(interest: string): void {
  window.fbq?.('track', 'Lead')
  window.gtag?.('event', 'conversion', { send_to: ADS_LEAD_FORM })
  window.gtag?.('event', 'generate_lead', {
    event_category: 'contact',
    event_label: interest,
  })
}

/** Conversión "Clic a WhatsApp". */
export function trackWhatsAppClick(source: WhatsAppClickSource): void {
  window.fbq?.('track', 'Contact', { content_name: 'WhatsApp', content_category: source })
  window.gtag?.('event', 'whatsapp_click', { source })
  window.gtag?.('event', 'conversion', { send_to: ADS_WHATSAPP })
}
