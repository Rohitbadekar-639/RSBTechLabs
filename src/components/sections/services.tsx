"use client"

import { Bot, LayoutDashboard, Zap } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Reveal } from "@/components/motion"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const services: {
  icon: LucideIcon
  title: string
  description: string
}[] = [
  {
    icon: Bot,
    title: "AI Agents & Automation",
    description:
      "Automate customer support, lead qualification, and appointment booking via WhatsApp & Voice AI.",
  },
  {
    icon: Zap,
    title: "Custom Web Platforms",
    description:
      "High-speed, scalable web applications tailored to your business logic, beyond basic templates.",
  },
  {
    icon: LayoutDashboard,
    title: "Micro-SaaS Solutions",
    description:
      "Internal tools and dashboards designed to streamline your specific industry operations.",
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">
            Core Services
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
            Built for operators who need outcomes, not decks.
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            High-value systems that cut costs, capture demand, and give your
            team leverage — without enterprise bloat.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <Card className="group h-full border-border/70 bg-card/60 transition-colors hover:border-brand/40 hover:bg-card">
                <CardHeader className="gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand transition-transform group-hover:scale-105">
                    <service.icon className="size-5" />
                  </div>
                  <CardTitle className="font-heading text-xl">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
