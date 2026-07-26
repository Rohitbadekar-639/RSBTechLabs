"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/motion"
import { Badge } from "@/components/ui/badge"
import { demoImages } from "@/lib/demo-images"
import { cn } from "@/lib/utils"

const demos = [
  {
    title: "Dental Clinic AI Booking Flow",
    badge: "Built in 48 Hours",
    description:
      "WhatsApp-first intake that qualifies patients, books slots, and syncs to the clinic calendar.",
    image: demoImages.dental.clinic,
    overlay: "from-teal-950/80 via-teal-950/35 to-transparent",
    href: "/demos/dental",
    previewLabel: "SmileCraft Dental",
  },
  {
    title: "Commercial Machinery Rental Portal",
    badge: "200% ROI",
    description:
      "Catalog, availability, and quote requests — built for operators who rent heavy equipment daily.",
    image: demoImages.machinery.excavator,
    overlay: "from-zinc-950/85 via-zinc-950/40 to-transparent",
    href: "/demos/machinery",
    previewLabel: "Apex Heavy Rentals",
  },
  {
    title: "Interior Design Lead Capture Site",
    badge: "Built in 48 Hours",
    description:
      "Visual project intake that routes warm leads to designers with budget and style preferences attached.",
    image: demoImages.interior.living,
    overlay: "from-[#14110f]/85 via-[#14110f]/40 to-transparent",
    href: "/demos/interior",
    previewLabel: "Aura Luxury Interiors",
  },
]

export function Demos() {
  return (
    <section id="prototypes" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.7_0.15_230_/_0.08),transparent_55%)]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">
            Speculative Demos
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Live prototypes that prove the idea before you invest.
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            See how we ship clickable systems fast — so stakeholders can feel
            the ROI before full production.
          </p>
        </Reveal>

        <div className="mt-14 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {demos.map((demo, i) => (
            <Reveal
              key={demo.title}
              delay={i * 0.08}
              className={cn("break-inside-avoid", i === 1 && "md:mt-10")}
            >
              <Link
                href={demo.href}
                className="group block overflow-hidden rounded-2xl border border-border/70 bg-card/50 transition-colors hover:border-brand/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
              >
                <article>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={demo.image}
                      alt={demo.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-t",
                        demo.overlay
                      )}
                    />
                    <Badge className="absolute top-4 left-4 border-0 bg-background/90 text-foreground shadow-sm backdrop-blur">
                      {demo.badge}
                    </Badge>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-xs font-medium tracking-wide text-white/80 uppercase">
                        Live preview
                      </p>
                      <p className="mt-0.5 font-heading text-lg font-semibold text-white">
                        {demo.previewLabel}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-lg font-semibold tracking-tight">
                        {demo.title}
                      </h3>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {demo.description}
                    </p>
                    <p className="pt-1 text-xs font-semibold tracking-wide text-brand uppercase">
                      Open live demo
                    </p>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
