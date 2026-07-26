"use client"

import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden pt-16"
    >
      {/* Full-bleed atmospheric plane */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0 opacity-[0.35] dark:opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
        <motion.div
          className="absolute -left-1/4 top-1/4 size-[42rem] rounded-full bg-brand/20 blur-[120px]"
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-1/4 bottom-0 size-[36rem] rounded-full bg-cyan-500/15 blur-[100px]"
          animate={{ opacity: [0.25, 0.45, 0.25], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
        <motion.p
          className="font-heading text-sm font-semibold tracking-[0.2em] text-brand uppercase sm:text-base"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {siteConfig.name}
        </motion.p>

        <motion.h1
          className="mt-5 max-w-4xl font-heading text-4xl font-bold tracking-tight text-balance text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          We Don&apos;t Just Build Websites. We Build{" "}
          <span className="text-brand">AI-Powered Revenue Engines.</span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
        >
          {siteConfig.name} helps SMEs and growing businesses cut operational
          costs and scale faster with custom Web Apps, AI Agents, and automated
          workflows.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
        >
          <Button
            render={<a href="#contact" />}
            className="h-12 gap-2 rounded-lg bg-brand px-6 text-base font-semibold text-brand-foreground hover:bg-brand/90"
          >
            Book a Free Strategy Call
            <ArrowRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            render={<a href="#prototypes" />}
            className="h-12 gap-2 rounded-lg border-border/80 bg-background/40 px-6 text-base font-medium backdrop-blur-sm"
          >
            <Play className="size-4" />
            View Live Demos
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
