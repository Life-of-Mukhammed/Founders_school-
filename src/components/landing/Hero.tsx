"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronRight, Apple, PlayCircle, Rocket } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const [device, setDevice] = useState<"ios" | "android" | "desktop">("desktop")
  const heroImage = PlaceHolderImages.find(img => img.id === "app-mockup")

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
    if (/iPad|iPhone|iPod/.test(userAgent)) setDevice("ios")
    else if (/android/i.test(userAgent)) setDevice("android")
  }, [])

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-premium-gradient">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Rocket className="w-3.5 h-3.5" />
            🚀 2000+ startup asoschilari qo‘shilgan
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-white animate-in fade-in slide-in-from-bottom-4 duration-700">
            O‘zbekistonning eng yetakchi <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">startup asoschilari</span> uchun mobil ilova
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Ta'lim, networking va investitsiya imkoniyatlari — endi telefoningizda. Jamiyatga qo'shiling va biznesingizni yangi bosqichga olib chiqing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <Button 
              size="lg" 
              className={`h-14 px-8 bg-white text-black hover:bg-white/90 font-bold transition-all transform hover:scale-105 ${device === 'ios' ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}`}
            >
              <Apple className="w-6 h-6 mr-2" />
              App Store
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className={`h-14 px-8 border-white/20 hover:bg-white/5 text-white font-bold transition-all transform hover:scale-105 ${device === 'android' ? 'ring-2 ring-accent ring-offset-2 ring-offset-background' : ''}`}
            >
              <PlayCircle className="w-6 h-6 mr-2" />
              Google Play
            </Button>
          </div>
        </div>

        <div className="mt-20 relative max-w-5xl mx-auto group">
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-[2.5rem] blur-3xl opacity-50 group-hover:opacity-75 transition duration-1000"></div>
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-card/50 backdrop-blur-sm shadow-2xl p-4 md:p-8">
            <div className="aspect-[16/9] relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/5">
              {heroImage && (
                <Image 
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-contain transform transition duration-1000 group-hover:scale-[1.02]"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}