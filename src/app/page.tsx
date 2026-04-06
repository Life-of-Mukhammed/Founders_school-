
import { Navbar } from "@/components/landing/Navbar"
import { Hero } from "@/components/landing/Hero"
import { FeatureTicker } from "@/components/landing/FeatureTicker"
import { Features } from "@/components/landing/Features"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"
import { Partners } from "@/components/landing/Partners"
import { SuccessStories } from "@/components/landing/SuccessStories"

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <Hero />
      <FeatureTicker />
      <SuccessStories />
      <Features />
      <Partners />
      <CTA />
      <Footer />
    </main>
  )
}
