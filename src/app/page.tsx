import { Navbar } from "@/components/landing/Navbar"
import { Hero } from "@/components/landing/Hero"
import { ValueProp } from "@/components/landing/ValueProp"
import { FeatureTicker } from "@/components/landing/FeatureTicker"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"
import { Partners } from "@/components/landing/Partners"

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <Hero />
      <FeatureTicker />
      <ValueProp />
      <Partners />
      <CTA />
      <Footer />
    </main>
  )
}
