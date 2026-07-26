"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Award,
  Clock,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { demoImages } from "@/lib/demo-images"
import { whatsappLink } from "@/lib/whatsapp"
import { cn } from "@/lib/utils"

const BOOKING_MESSAGE =
  "Hi Dr. Mehta, I'd like to book a dental consultation"

type ChatMsg = { id: string; from: "bot" | "user"; text: string }

const treatments = [
  {
    title: "Dental Implants",
    desc: "Permanent tooth replacement with guided digital planning.",
    icon: ShieldCheck,
    image: demoImages.dental.clinic,
  },
  {
    title: "Braces & Aligners",
    desc: "Straighten smiles with discreet, doctor-supervised plans.",
    icon: Sparkles,
    image: demoImages.dental.smile,
  },
  {
    title: "Teeth Whitening",
    desc: "Clinic-grade whitening for a brighter smile in one visit.",
    icon: Stethoscope,
    image: demoImages.dental.patient,
  },
]

const reviews = [
  {
    name: "Ananya R.",
    text: "Booked my cleaning over WhatsApp in under 2 minutes. The AI assistant was surprisingly helpful.",
    rating: 5,
  },
  {
    name: "Vikram S.",
    text: "Dr. Mehta explained my implant options clearly. The clinic feels modern and calm.",
    rating: 5,
  },
  {
    name: "Priya M.",
    text: "No more waiting on hold. I got a same-day slot confirmation after work hours.",
    rating: 5,
  },
]

const hours = [
  { day: "Mon – Fri", time: "9:00 AM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "10:00 AM – 2:00 PM" },
]

const scriptedReplies = [
  "Hi! I'm SmileCraft's AI assistant 👋 How can I help today?",
  "Great — I can check Dr. Mehta's calendar. Prefer morning or evening?",
  "Perfect. I have Thursday 5:30 PM or Friday 11:00 AM available. Which works?",
  "Slot held for 10 minutes. Tap below to confirm on WhatsApp with Dr. Mehta.",
]

export function DentalDemo() {
  const waHref = whatsappLink(BOOKING_MESSAGE)
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [typing, setTyping] = useState(false)
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState("")
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages, typing])

  useEffect(() => {
    if (!chatOpen || messages.length > 0) return
    setTyping(true)
    const t = setTimeout(() => {
      setTyping(false)
      setMessages([
        { id: "m0", from: "bot", text: scriptedReplies[0] },
      ])
      setStep(1)
    }, 700)
    return () => clearTimeout(t)
  }, [chatOpen, messages.length])

  function pushUser(text: string) {
    const clean = text.trim()
    if (!clean) return
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: "user", text: clean },
    ])
    setDraft("")
    const next = Math.min(step, scriptedReplies.length - 1)
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          from: "bot",
          text: scriptedReplies[next] ?? scriptedReplies.at(-1)!,
        },
      ])
      setStep((s) => Math.min(s + 1, scriptedReplies.length - 1))
    }, 900)
  }

  return (
    <>
      <header className="border-b border-teal-900/10 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="font-heading text-base font-bold tracking-tight text-teal-950 sm:text-lg">
            SmileCraft{" "}
            <span className="font-medium text-teal-600">Dental</span>
          </div>
          <Button
            render={<a href={waHref} target="_blank" rel="noopener noreferrer" />}
            className="cta-pulse h-10 bg-teal-600 px-4 font-semibold text-white hover:bg-teal-700"
          >
            Book Instant Appointment
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#99f6e4_0%,transparent_50%),linear-gradient(180deg,#ecfeff_0%,#f6fafb_55%,#ffffff_100%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-teal-700 uppercase">
              Implant Center · Est. 2014
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-teal-950 text-balance sm:text-5xl lg:text-6xl">
              Your smile, booked in one WhatsApp message.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              SmileCraft Dental & Implant Center combines clinical excellence
              with an AI booking assistant — so patients never wait on hold.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                render={
                  <a href={waHref} target="_blank" rel="noopener noreferrer" />
                }
                className="cta-pulse h-12 gap-2 bg-teal-600 px-6 text-base font-semibold text-white hover:bg-teal-700"
              >
                Book Instant Appointment
              </Button>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Award className="size-4 text-teal-600" />
                MDS · 12+ years implant experience
              </div>
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-teal-200/80 bg-white/80 p-4 shadow-sm backdrop-blur">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-teal-100">
                <Image
                  src={demoImages.dental.doctor}
                  alt="Dr. Divya Mehta"
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-heading font-semibold text-teal-950">
                  Dr. Divya Mehta, MDS
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Lead Implantologist & Clinical Director. Member, Indian Society
                  of Oral Implantologists.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-teal-200/60 shadow-xl shadow-teal-900/10"
          >
            <Image
              src={demoImages.dental.clinic}
              alt="Modern SmileCraft dental clinic interior"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-teal-950/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white sm:p-8">
              <p className="text-sm font-medium text-teal-100">Next available</p>
              <p className="mt-1 font-heading text-2xl font-bold sm:text-3xl">
                Today · 5:30 PM
              </p>
              <p className="mt-2 text-sm text-teal-50/90">
                Cleaning · Whitening consult · Implant evaluation
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-teal-950 sm:text-4xl">
          Treatments patients book most
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {treatments.map((t) => (
            <div
              key={t.title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={t.image}
                  alt={t.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <t.icon className="size-5" />
                </div>
                <h3 className="mt-3 font-heading text-lg font-semibold">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-teal-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Real patients. Real results.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure
                key={r.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex gap-1 text-amber-300">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-teal-50/90">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-white">
                  {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-2">
          <div className="relative min-h-56 lg:min-h-full">
            <Image
              src={demoImages.dental.patient}
              alt="Patient smiling after dental treatment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-teal-950">
              <Clock className="size-5 text-teal-600" />
              Clinic hours
            </h2>
            <ul className="mt-6 space-y-3">
              {hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="font-medium text-slate-800">{h.day}</span>
                  <span className="text-slate-600">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-teal-50 p-5">
              <p className="font-heading text-lg font-semibold text-teal-950">
                After-hours booking still works
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Chat with our AI assistant below — it holds your slot and
                confirms with Dr. Mehta on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating chat launcher */}
      <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="flex h-[min(28rem,70svh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
                <div className="flex items-center gap-3">
                  <div className="relative size-9 overflow-hidden rounded-full ring-2 ring-white/30">
                    <Image
                      src={demoImages.dental.doctor}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">SmileCraft AI</p>
                    <p className="text-[11px] text-emerald-100">Online · replies instantly</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="rounded-full p-1 hover:bg-white/10"
                  aria-label="Close chat"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div
                ref={listRef}
                className="flex-1 space-y-2 overflow-y-auto bg-[#ECE5DD] px-3 py-3"
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3 py-2 text-sm shadow-sm",
                      m.from === "bot"
                        ? "rounded-tl-md bg-white text-slate-800"
                        : "ml-auto rounded-tr-md bg-[#DCF8C6] text-slate-800"
                    )}
                  >
                    {m.text}
                  </div>
                ))}
                {typing && (
                  <div className="w-fit rounded-2xl rounded-tl-md bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
                    <span className="inline-flex gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:120ms]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:240ms]" />
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 bg-white p-2">
                <form
                  className="flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault()
                    pushUser(draft)
                  }}
                >
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message…"
                    className="h-10 flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-400"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="size-10 rounded-full bg-[#25D366] text-white hover:bg-[#1ebe57]"
                    aria-label="Send"
                  >
                    <Send className="size-4" />
                  </Button>
                </form>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex h-9 items-center justify-center gap-2 rounded-lg bg-teal-600 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  <MessageCircle className="size-3.5" />
                  Confirm booking on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          className="group relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105"
          aria-label={chatOpen ? "Close WhatsApp AI Assistant" : "Open WhatsApp AI Assistant"}
        >
          {!chatOpen && (
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
          )}
          {chatOpen ? (
            <X className="relative size-6" />
          ) : (
            <MessageCircle className="relative size-6" />
          )}
        </button>
      </div>
    </>
  )
}
