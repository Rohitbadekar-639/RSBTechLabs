import Link from "next/link"

import { siteConfig } from "@/lib/site"

/** Persistent demo chrome — returns visitors to the agency portfolio. */
export function DemoBanner() {
  return (
    <div className="sticky top-0 z-[60] border-b border-white/10 bg-[#0b1220] px-3 py-2.5 text-center text-sm text-white/90">
      <Link
        href="/"
        className="font-medium transition-colors hover:text-white"
      >
        👈 Live Demo Built by {siteConfig.name} —{" "}
        <span className="underline underline-offset-2">Back to Portfolio</span>
      </Link>
    </div>
  )
}
