export const WHATSAPP = "5511918220072"
export const INSTAGRAM = "https://www.instagram.com/patricia.c.inocencio/"
export const CRECI = "CRECI 310455-F"

export const waLink = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
// Abre a janelinha de chat do site (ver WhatsAppChat).
export const openChat = (msg = "") => window.dispatchEvent(new CustomEvent("wa:open", { detail: msg }))
export const MSG = "Olá, Patricia! Vi seu site e gostaria de conversar sobre imóveis de alto padrão."
