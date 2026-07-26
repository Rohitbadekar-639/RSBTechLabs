/** Site-wide constants — update WhatsApp number before launch. */
export const siteConfig = {
  name: "RSB Tech Labs",
  tagline: "AI-Powered Revenue Engines for Growing Businesses",
  email: "hello@rsbtechlabs.com",
  /** Replace with your real WhatsApp number (country code, no + or spaces). */
  whatsappNumber: "9850557009",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}`
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "ROI Engine", href: "#why-us" },
    { label: "Prototypes", href: "#prototypes" },
    { label: "Contact", href: "#contact" },
  ],
} as const
