"use client"

import { CheckCircle2, XCircle } from "lucide-react"

import { Reveal } from "@/components/motion"
import { siteConfig } from "@/lib/site"

const oldWay = [
  "Manual data entry eating staff hours",
  "Missed customer calls after hours",
  "Slow WordPress sites that bounce leads",
  "Scattered spreadsheets instead of systems",
]

const newWay = [
  "AI WhatsApp booking bots that never sleep",
  "Automated CRM lead capture & routing",
  "Lightning-fast Next.js business portals",
  "Workflows that pay for themselves in weeks",
]

export function WhyUs() {
  return (
    <section id="why-us" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand/[0.03] to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">
            ROI Engine
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            The old stack leaks revenue. Ours compounds it.
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            Most local businesses still run on tools built for 2012. We replace
            friction with automation — so every inquiry has a path to revenue.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-destructive/20 bg-destructive/[0.04] p-6 sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-foreground">
                The Old Way
              </h3>
              <ul className="mt-6 space-y-4">
                {oldWay.map((item) => (
                  <li key={item} className="flex gap-3 text-muted-foreground">
                    <XCircle className="mt-0.5 size-5 shrink-0 text-destructive/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-brand/30 bg-brand/[0.06] p-6 sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-foreground">
                The {siteConfig.name} Way
              </h3>
              <ul className="mt-6 space-y-4">
                {newWay.map((item) => (
                  <li key={item} className="flex gap-3 text-foreground/90">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
