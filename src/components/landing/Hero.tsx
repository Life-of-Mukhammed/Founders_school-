
"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Apple, PlayCircle, Rocket } from "lucide-react"

export function Hero() {
  const [device, setDevice] = useState<"ios" | "android" | "desktop">("desktop")

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
    if (/iPad|iPhone|iPod/.test(userAgent)) setDevice("ios")
    else if (/android/i.test(userAgent)) setDevice("android")
  }, [])

  return (
    <section className="relative pt-48 pb-32 overflow-hidden bg-premium-gradient">
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Rocket className="w-3.5 h-3.5" />
            🚀 2000+ startup asoschilari qo‘shilgan
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] text-white animate-in fade-in slide-in-from-bottom-4 duration-700">
            O‘zbekistonning eng yetakchi <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">startup asoschilari</span> uchun
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Ta'lim, networking va investitsiya imkoniyatlari — endi telefoningizda. Jamiyatga qo'shiling va biznesingizni yangi bosqichga olib chiqing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <Button 
              size="lg" 
              className={`h-16 px-10 rounded-2xl bg-white text-black hover:bg-white/90 font-bold text-lg shadow-2xl transition-all transform hover:scale-105 ${device === 'ios' ? 'ring-4 ring-primary ring-offset-4 ring-offset-background' : ''}`}
            >
              <Apple className="w-7 h-7 mr-3" />
              App Store
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className={`h-16 px-10 rounded-2xl border-white/20 hover:bg-white/5 text-white font-bold text-lg transition-all transform hover:scale-105 ${device === 'android' ? 'ring-4 ring-accent ring-offset-4 ring-offset-background' : ''}`}
            >
              <PlayCircle className="w-7 h-7 mr-3" />
              Google Play
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
