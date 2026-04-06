import { Navbar } from "@/components/landing/Navbar"
import { Hero } from "@/components/landing/Hero"
import { ValueProp } from "@/components/landing/ValueProp"
import { SuccessStories } from "@/components/landing/SuccessStories"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <section id="partners" className="py-12 border-y border-border/50 bg-secondary/10 overflow-hidden">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-8">Trusted by founders from</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {/* Using text-based placeholder logos as specified by minimal aesthetic */}
            <span className="text-2xl font-black tracking-tighter">STRIPE</span>
            <span className="text-2xl font-black tracking-tighter">VERCEL</span>
            <span className="text-2xl font-black tracking-tighter">AIRBNB</span>
            <span className="text-2xl font-black tracking-tighter">NOTION</span>
            <span className="text-2xl font-black tracking-tighter">REPLICATE</span>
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