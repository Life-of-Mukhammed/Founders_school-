"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Apple, PlayCircle, Rocket } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const [device, setDevice] = useState<"ios" | "android" | "desktop">("desktop")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
    if (/iPad|iPhone|iPod/.test(userAgent)) setDevice("ios")
    else if (/android/i.test(userAgent)) setDevice("android")
  }, [])

  const appImage = PlaceHolderImages.find(img => img.id === "app-mockup")

  if (!isMounted) return null

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-premium-gradient">
      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest"
            >
              <Rocket className="w-3.5 h-3.5" />
              🚀 2000+ startup asoschilari qo‘shilgan
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-foreground"
            >
              O‘zbekistonning eng yetakchi <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">startup asoschilari</span> uchun
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Ta'lim, networking va investitsiya imkoniyatlari — endi telefoningizda. Jamiyatga qo'shiling va biznesingizni yangi bosqichga olib chiqing.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <Button 
                size="lg" 
                className={`h-14 px-8 rounded-xl bg-primary text-white hover:bg-primary/90 font-bold shadow-2xl transition-all transform hover:scale-105 w-full sm:w-auto ${device === 'ios' ? 'ring-2 ring-primary ring-offset-4 ring-offset-background' : ''}`}
              >
                <Apple className="w-6 h-6 mr-2" />
                App Store
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className={`h-14 px-8 rounded-xl border-primary/20 hover:bg-primary/5 text-foreground font-bold transition-all transform hover:scale-105 w-full sm:w-auto ${device === 'android' ? 'ring-2 ring-accent ring-offset-4 ring-offset-background' : ''}`}
              >
                <PlayCircle className="w-6 h-6 mr-2" />
                Google Play
              </Button>
            </motion.div>
          </div>

          {/* Animated Mobile Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 relative w-full max-w-[400px] lg:max-w-none flex justify-center lg:justify-end"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-[100px] opacity-50"></div>
            
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[280px] h-[580px] md:w-[320px] md:h-[650px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.3)] overflow-hidden"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
              
              {appImage && (
                <div className="relative w-full h-full">
                  <Image 
                    src={appImage.imageUrl}
                    alt="Founders Community App"
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint="mobile app interface"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
                </div>
              )}
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}