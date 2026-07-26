import type { Metadata } from "next"

import { DemoBanner } from "@/components/demos/demo-banner"
import { DentalDemo } from "@/components/demos/dental-demo"

export const metadata: Metadata = {
  title: "SmileCraft Dental — AI Booking Demo",
  description:
    "Interactive demo: AI WhatsApp booking flow for SmileCraft Dental & Implant Center. Built by RSB Tech Labs.",
  robots: { index: false, follow: false },
}

export default function DentalDemoPage() {
  return (
    <div className="min-h-svh bg-[#f6fafb] text-slate-900">
      <DemoBanner />
      <DentalDemo />
    </div>
  )
}
