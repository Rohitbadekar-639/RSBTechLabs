"use client"

import { Mail, MessageCircle, Send } from "lucide-react"
import { FormEvent, useState } from "react"

import { Reveal } from "@/components/motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { siteConfig } from "@/lib/site"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "")
    const business = String(data.get("business") ?? "")
    const bottleneck = String(data.get("bottleneck") ?? "")

    const subject = encodeURIComponent(`Strategy call — ${business || name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nBusiness: ${business}\nBiggest bottleneck:\n${bottleneck}`
    )

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-brand/[0.08] via-card/80 to-background p-6 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl">
                Stop losing leads to outdated tech. Let&apos;s build your AI
                advantage today.
              </h2>
              <p className="mt-4 text-muted-foreground sm:text-lg">
                Tell us where the friction is. We&apos;ll map a prototype path —
                usually within 48 hours of the first call.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  render={
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="h-12 gap-2 bg-[#25D366] px-5 font-semibold text-white hover:bg-[#1ebe57]"
                >
                  <MessageCircle className="size-4" />
                  Chat on WhatsApp
                </Button>
                <Button
                  variant="outline"
                  render={<a href={`mailto:${siteConfig.email}`} />}
                  className="h-12 gap-2 px-5 font-medium"
                >
                  <Mail className="size-4" />
                  {siteConfig.email}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-border/60 bg-background/70 p-5 backdrop-blur-sm sm:p-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="h-11"
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="business">Business Name</Label>
                  <Input
                    id="business"
                    name="business"
                    required
                    placeholder="Clinic, rental shop, studio…"
                    className="h-11"
                    autoComplete="organization"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bottleneck">Biggest Bottleneck</Label>
                  <Textarea
                    id="bottleneck"
                    name="bottleneck"
                    required
                    placeholder="Missed calls, slow quoting, no follow-ups…"
                    className="min-h-28 resize-y"
                  />
                </div>
                <Button
                  type="submit"
                  className="h-12 w-full gap-2 bg-brand font-semibold text-brand-foreground hover:bg-brand/90"
                >
                  <Send className="size-4" />
                  {submitted ? "Opening email…" : "Request Free Prototype"}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  No spam. We reply within one business day.
                </p>
              </form>
            </Reveal>
          </div>

          <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row sm:items-center">
            <p className="font-heading text-sm font-semibold">
              {siteConfig.name}
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
          </footer>
        </div>
      </div>
    </section>
  )
}
