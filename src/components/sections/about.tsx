"use client"

import Image from "next/image"

import { Reveal } from "@/components/motion"

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl border border-border/70">
              <Image
                src="/rohit.jpg"
                alt="Lead Engineer - RSB Tech Labs"
                fill
                className="object-cover rounded-xl"
                sizes="(max-width: 1024px) 100vw, 384px"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <p className="font-heading text-2xl font-bold tracking-tight">
                  Lead Engineer
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Full-stack · AI systems · Product delivery
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-sm font-semibold tracking-widest text-brand uppercase">
              Authority
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Enterprise-grade systems. Local-business clarity.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Led by a software engineer with years of production experience
              building full-stack applications. We bridge the gap between heavy
              enterprise technology and local business needs — shipping AI
              automations, agents, and web platforms that operators can actually
              run day-to-day.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {[
                { label: "Focus", value: "SME / SMB" },
                { label: "Stack", value: "Next.js + AI" },
                { label: "Model", value: "Prototype → Scale" },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-xs tracking-wider text-muted-foreground uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold sm:text-base">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
