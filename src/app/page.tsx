import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Demos } from "@/components/sections/demos"
import { Hero } from "@/components/sections/hero"
import { Navbar } from "@/components/sections/navbar"
import { Services } from "@/components/sections/services"
import { WhyUs } from "@/components/sections/why-us"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhyUs />
        <Services />
        <Demos />
        <About />
        <Contact />
      </main>
    </>
  )
}
