import { siteConfig } from "@/lib/site"

/** Build a wa.me URL with an optional pre-filled message. */
export function whatsappLink(message?: string, phone = siteConfig.whatsappNumber) {
  const base = `https://wa.me/${phone}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message: string, phone = siteConfig.whatsappNumber) {
  window.open(whatsappLink(message, phone), "_blank", "noopener,noreferrer")
}
