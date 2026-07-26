"use client"

import Image from "next/image"
import { FormEvent, useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  Calculator,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Truck,
} from "lucide-react"

import { DemoModal } from "@/components/demos/demo-modal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { demoImages } from "@/lib/demo-images"
import { openWhatsApp, whatsappLink } from "@/lib/whatsapp"

const fleet = [
  {
    id: "excavator-20t",
    name: "Yellow CAT Excavator 20T",
    daily: 18500,
    status: "Available",
    image: demoImages.machinery.excavator,
    badges: ["148 HP", "9.6m Reach", "Available for Pune & Satara Sites"],
    specs: { power: "148 HP", reach: "9.6 m", weight: "20.2 t" },
  },
  {
    id: "jcb-3dx",
    name: "JCB Backhoe Loader 3DX",
    daily: 9200,
    status: "Available",
    image: demoImages.machinery.jcb,
    badges: ["76 HP", "4.8m Dig Depth", "Available for Pune & Satara Sites"],
    specs: { power: "76 HP", dig: "4.8 m", bucket: "1.1 m³" },
  },
  {
    id: "crane-25t",
    name: "25T Mobile Crane",
    daily: 24000,
    status: "Limited",
    image: demoImages.machinery.crane,
    badges: ["25T Capacity", "31m Boom", "Available for Pune Sites"],
    specs: { capacity: "25 t", boom: "31 m", drive: "8x4" },
  },
  {
    id: "dump-truck",
    name: "Volvo Articulated Dump Truck",
    daily: 14500,
    status: "Available",
    image: demoImages.machinery.dumpTruck,
    badges: ["40T Payload", "6x6 Drive", "Available for Pune & Satara Sites"],
    specs: { payload: "40 t", drive: "6x6", fuel: "Diesel" },
  },
]

export function MachineryDemo() {
  const [open, setOpen] = useState(false)
  const [machineId, setMachineId] = useState(fleet[0].id)
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [name, setName] = useState("")

  const selected = useMemo(
    () => fleet.find((m) => m.id === machineId) ?? fleet[0],
    [machineId]
  )

  const days = useMemo(() => {
    if (!startDate || !endDate) return 0
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diff = Math.ceil((end.getTime() - start.getTime()) / 86400000) + 1
    return diff > 0 ? diff : 0
  }, [startDate, endDate])

  const estimate = days * selected.daily

  function openQuote(id?: string) {
    if (id) setMachineId(id)
    setOpen(true)
  }

  function submitQuote(e: FormEvent) {
    e.preventDefault()
    const message = [
      `Hi Apex Heavy Machinery, I'd like a rental quote.`,
      `Name: ${name || "Not provided"}`,
      `Machine: ${selected.name}`,
      `Dates: ${startDate || "TBD"} → ${endDate || "TBD"} (${days || "?"} day/s)`,
      `Est. daily rate: ₹${selected.daily.toLocaleString("en-IN")}`,
      `Est. total: ₹${estimate.toLocaleString("en-IN")}`,
      `Sites: Pune & Satara`,
    ].join("\n")
    openWhatsApp(message)
    setOpen(false)
  }

  return (
    <div className="bg-[#0a0c10] text-zinc-100">
      <header className="border-b border-white/10 bg-[#0a0c10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="font-heading text-base font-bold tracking-tight sm:text-lg">
            Apex <span className="text-amber-400">Heavy</span>
          </div>
          <Button
            onClick={() => openQuote()}
            className="h-10 gap-2 bg-amber-500 px-4 font-semibold text-zinc-950 hover:bg-amber-400"
          >
            <Calculator className="size-4" />
            Get Quote
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={demoImages.machinery.excavator}
            alt=""
            fill
            priority
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c10]/70 via-[#0a0c10]/85 to-[#0a0c10]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold tracking-[0.2em] text-amber-400 uppercase"
          >
            Apex Heavy Machinery & Equipment Rentals
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Rent excavators, JCBs & cranes — priced in minutes.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-2xl text-base text-zinc-300 sm:text-lg"
          >
            Live fleet availability across Pune & Satara, transparent daily
            rates, and instant WhatsApp quotes for contractors who can&apos;t
            wait on email chains.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button
              onClick={() => openQuote()}
              className="h-12 gap-2 bg-amber-500 px-6 text-base font-semibold text-zinc-950 hover:bg-amber-400"
            >
              <Calculator className="size-4" />
              Calculate Daily Rate & Get Quote
            </Button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-zinc-300">
              <MapPin className="size-3.5 text-amber-400" />
              Serving Pune & Satara
            </span>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
          <Truck className="size-4 text-amber-400" />
          Live fleet catalog
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {fleet.map((machine) => (
            <article
              key={machine.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={machine.image}
                  alt={machine.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge
                    className={
                      machine.status === "Available"
                        ? "border-0 bg-emerald-500/90 text-white"
                        : "border-0 bg-amber-500/90 text-zinc-950"
                    }
                  >
                    {machine.status}
                  </Badge>
                </div>
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-lg font-semibold">
                    {machine.name}
                  </h3>
                  <p className="shrink-0 text-right">
                    <span className="font-heading text-lg font-bold text-amber-400">
                      ₹{machine.daily.toLocaleString("en-IN")}
                    </span>
                    <span className="block text-xs text-zinc-500">/ day</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {machine.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(machine.specs).map(([k, v]) => (
                      <tr key={k} className="border-t border-white/5">
                        <td className="py-2 capitalize text-zinc-500">{k}</td>
                        <td className="py-2 text-right font-medium text-zinc-200">
                          {v}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Button
                  onClick={() => openQuote(machine.id)}
                  className="h-11 w-full bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  Select & Quote
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3 sm:right-6 sm:bottom-6">
        <a
          href="tel:+919850557009"
          className="flex size-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 shadow-lg transition-transform hover:scale-105"
          aria-label="Call Apex"
        >
          <Phone className="size-5" />
        </a>
        <a
          href={whatsappLink(
            "Hi Apex Heavy Machinery, I need equipment for an upcoming project."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
          aria-label="WhatsApp Apex"
        >
          <MessageCircle className="size-5" />
        </a>
      </div>

      <DemoModal
        open={open}
        onOpenChange={setOpen}
        title="Calculate Daily Rate & Get Quote"
        description="Choose rental dates — we'll open WhatsApp with your inquiry ready to send."
      >
        <form onSubmit={submitQuote} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Site manager / contractor"
              className="h-11 border-white/10 bg-zinc-900"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="machine">Machine</Label>
            <select
              id="machine"
              value={machineId}
              onChange={(e) => setMachineId(e.target.value)}
              className="h-11 w-full rounded-lg border border-white/10 bg-zinc-900 px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            >
              {fleet.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="start">Start date</Label>
              <Input
                id="start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-11 border-white/10 bg-zinc-900"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end">End date</Label>
              <Input
                id="end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="h-11 border-white/10 bg-zinc-900"
                required
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-amber-500/20">
            <div className="relative h-24">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                className="object-cover opacity-70"
                sizes="400px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-4">
                <p className="text-xs tracking-wide text-amber-200/80 uppercase">
                  Estimate
                </p>
                <p className="font-heading text-2xl font-bold text-amber-300">
                  ₹{estimate.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-zinc-400">
                  {days || 0} day/s × ₹{selected.daily.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            className="h-12 w-full gap-2 bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
          >
            <CheckCircle2 className="size-4" />
            Send quote on WhatsApp
          </Button>
        </form>
      </DemoModal>
    </div>
  )
}
