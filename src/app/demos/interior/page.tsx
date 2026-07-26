import type { Metadata } from "next"

import { DemoBanner } from "@/components/demos/demo-banner"
import { InteriorDemo } from "@/components/demos/interior-demo"

export const metadata: Metadata = {
  title: "Aura Luxury Interiors — Lead Engine Demo",
  description:
    "Interactive demo: interior design lead capture with instant cost estimate quiz. Built by RSB Tech Labs.",
  robots: { index: false, follow: false },
}

export default function InteriorDemoPage() {
  return (
    <div className="min-h-svh">
      <DemoBanner />
      <InteriorDemo />
    </div>
  )
}
