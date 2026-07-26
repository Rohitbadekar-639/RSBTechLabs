import type { Metadata } from "next"

import { DemoBanner } from "@/components/demos/demo-banner"
import { MachineryDemo } from "@/components/demos/machinery-demo"

export const metadata: Metadata = {
  title: "Apex Heavy Machinery — Rental Portal Demo",
  description:
    "Interactive demo: commercial machinery rental catalog with instant WhatsApp quotes. Built by RSB Tech Labs.",
  robots: { index: false, follow: false },
}

export default function MachineryDemoPage() {
  return (
    <div className="min-h-svh">
      <DemoBanner />
      <MachineryDemo />
    </div>
  )
}
