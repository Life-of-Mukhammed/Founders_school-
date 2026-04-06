import { Navbar } from "@/components/landing/Navbar"
import { Hero } from "@/components/landing/Hero"
import { ValueProp } from "@/components/landing/ValueProp"
import { SuccessStories } from "@/components/landing/SuccessStories"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <Hero />
      
      {/* Social Proof Section */}
      <section id="partners" className="py-20 border-y border-white/5 bg-white/[0.01]">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground/60 mb-12">Bizga ishongan loyihalar</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">EPAM</span>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">TBC BANK</span>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">UZUM</span>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">PAYME</span>
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">YANDEX</span>
          </div>
        </div>
      </section>

      <ValueProp />
      <SuccessStories />
      <CTA />
      <Footer />
    </main>
  )
}