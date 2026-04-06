import { Navbar } from "@/components/landing/Navbar"
import { Hero } from "@/components/landing/Hero"
import { ValueProp } from "@/components/landing/ValueProp"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"
import { Partners } from "@/components/landing/Partners"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ValueProp />
      <CTA />
      <Partners />
      <Footer />
    </main>
  )
}