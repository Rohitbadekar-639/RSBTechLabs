"use client"

import Image from "next/image"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  Building2,
  Home,
  MessageCircle,
  Store,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { demoImages } from "@/lib/demo-images"
import { openWhatsApp, whatsappLink } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

const propertyTypes = [
  { id: "apartment", label: "Apartment / Flat", icon: Building2 },
  { id: "villa", label: "Villa / Bungalow", icon: Home },
  { id: "commercial", label: "Commercial Space", icon: Store },
]

const budgets = [
  { id: "5-10", label: "₹5L – ₹10L" },
  { id: "10-25", label: "₹10L – ₹25L" },
  { id: "25-50", label: "₹25L – ₹50L" },
  { id: "50+", label: "₹50L+" },
]

const projects = [
  {
    title: "Skyline Penthouse",
    tag: "Residential",
    price: "Est. ₹28L – ₹42L",
    image: demoImages.interior.penthouse,
  },
  {
    title: "Boutique Hotel Lobby",
    tag: "Hospitality",
    price: "Est. ₹35L – ₹55L",
    image: demoImages.interior.office,
  },
  {
    title: "Modular Kitchen Studio",
    tag: "Residential",
    price: "Est. ₹8L – ₹14L",
    image: demoImages.interior.kitchen,
  },
  {
    title: "Modern Living Room",
    tag: "Residential",
    price: "Est. ₹12L – ₹18L",
    image: demoImages.interior.living,
  },
]

const process = [
  { step: "01", title: "Discover", desc: "Moodboards, measurements, and lifestyle brief." },
  { step: "02", title: "Design", desc: "3D concepts, material boards, lighting plans." },
  { step: "03", title: "Deliver", desc: "Site execution with curated furnishings." },
]

export function InteriorDemo() {
  const [step, setStep] = useState(1)
  const [property, setProperty] = useState("")
  const [budget, setBudget] = useState("")
  const [phone, setPhone] = useState("")

  function submitEstimate() {
    const propertyLabel =
      propertyTypes.find((p) => p.id === property)?.label ?? property
    const budgetLabel = budgets.find((b) => b.id === budget)?.label ?? budget
    const message = [
      `Hi Aura Luxury Interiors — I'd like an instant cost estimate & PDF catalog.`,
      `Property type: ${propertyLabel}`,
      `Budget range: ${budgetLabel}`,
      `WhatsApp: ${phone}`,
    ].join("\n")
    openWhatsApp(message)
  }

  return (
    <div className="bg-[#14110f] text-[#f5f0ea]">
      <header className="border-b border-white/10 bg-[#14110f]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="font-heading text-base font-bold tracking-tight sm:text-lg">
            Aura <span className="font-medium text-[#c4a574]">Luxury</span>
          </div>
          <Button
            onClick={() =>
              document.getElementById("estimate")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="h-10 bg-[#c4a574] px-4 font-semibold text-[#14110f] hover:bg-[#d4b888]"
          >
            Get Estimate
          </Button>
        </div>
      </header>

      <section className="relative min-h-[70svh] overflow-hidden">
        <Image
          src={demoImages.interior.living}
          alt="Luxury modern living room by Aura"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110f] via-[#14110f]/80 to-[#14110f]/35" />
        <div className="relative mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:py-24">
          <p className="text-sm font-semibold tracking-[0.22em] text-[#c4a574] uppercase">
            Aura Luxury Interior Studios
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Spaces that feel expensive — designed with intention.
          </h1>
          <p className="mt-5 max-w-xl text-base text-[#f5f0ea]/75 sm:text-lg">
            Ultra-sleek residential and commercial interiors. Get an instant
            cost estimate and receive our PDF catalog on WhatsApp.
          </p>
          <Button
            render={<a href="#estimate" />}
            className="mt-8 h-12 w-fit gap-2 bg-[#c4a574] px-6 text-base font-semibold text-[#14110f] hover:bg-[#d4b888]"
          >
            Get Instant Cost Estimate
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight">
          Featured projects
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute top-4 right-4 rounded-full bg-[#c4a574] px-3 py-1 text-xs font-bold text-[#14110f] shadow-lg">
                {p.price}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-xs tracking-wider text-white/70 uppercase">
                  {p.tag}
                </span>
                <h3 className="mt-1 font-heading text-xl font-semibold">
                  {p.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#1a1612] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-bold tracking-tight">
            Design process
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {process.map((item) => (
              <div key={item.step} className="border-l border-[#c4a574]/40 pl-5">
                <p className="font-heading text-sm text-[#c4a574]">{item.step}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#f5f0ea]/65">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="estimate"
        className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#1a1612] p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Get Instant Cost Estimate
          </h2>
          <p className="mt-2 text-sm text-[#f5f0ea]/65">
            3 quick steps — then receive the PDF catalog on WhatsApp.
          </p>

          <div className="mt-6 flex gap-2">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  step >= n ? "bg-[#c4a574]" : "bg-white/10"
                )}
              />
            ))}
          </div>

          <div className="mt-8 min-h-[220px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  className="space-y-3"
                >
                  <p className="text-sm font-medium">Select property type</p>
                  {propertyTypes.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setProperty(p.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                        property === p.id
                          ? "border-[#c4a574] bg-[#c4a574]/10"
                          : "border-white/10 hover:border-white/25"
                      )}
                    >
                      <p.icon className="size-5 text-[#c4a574]" />
                      <span className="font-medium">{p.label}</span>
                    </button>
                  ))}
                  <Button
                    disabled={!property}
                    onClick={() => setStep(2)}
                    className="mt-4 h-11 w-full bg-[#c4a574] font-semibold text-[#14110f] hover:bg-[#d4b888] disabled:opacity-40"
                  >
                    Continue
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  className="space-y-3"
                >
                  <p className="text-sm font-medium">Select budget range</p>
                  <div className="grid grid-cols-2 gap-3">
                    {budgets.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBudget(b.id)}
                        className={cn(
                          "rounded-xl border px-4 py-4 text-sm font-medium transition-colors",
                          budget === b.id
                            ? "border-[#c4a574] bg-[#c4a574]/10"
                            : "border-white/10 hover:border-white/25"
                        )}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="h-11 flex-1 border-white/15 bg-transparent"
                    >
                      Back
                    </Button>
                    <Button
                      disabled={!budget}
                      onClick={() => setStep(3)}
                      className="h-11 flex-1 bg-[#c4a574] font-semibold text-[#14110f] hover:bg-[#d4b888] disabled:opacity-40"
                    >
                      Continue
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="wa">WhatsApp number</Label>
                    <Input
                      id="wa"
                      type="tel"
                      inputMode="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-11 border-white/10 bg-[#14110f]"
                      required
                    />
                    <p className="text-xs text-[#f5f0ea]/50">
                      We&apos;ll send your PDF catalog to this number.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="h-11 flex-1 border-white/15 bg-transparent"
                    >
                      Back
                    </Button>
                    <Button
                      disabled={phone.trim().length < 8}
                      onClick={submitEstimate}
                      className="h-11 flex-1 gap-2 bg-[#25D366] font-semibold text-white hover:bg-[#1ebe57] disabled:opacity-40"
                    >
                      <MessageCircle className="size-4" />
                      Receive PDF Catalog
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <a
          href={whatsappLink(
            "Hi Aura Luxury Interiors, I'd like to discuss a design project."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-2xl border border-[#c4a574]/30 bg-[#c4a574]/10 px-6 py-4 font-heading font-semibold text-[#c4a574] transition-colors hover:bg-[#c4a574]/15"
        >
          <MessageCircle className="size-5" />
          Chat directly on WhatsApp
        </a>
      </div>
    </div>
  )
}
