
"use client"

import { Button } from "@/components/ui/button"
import { Apple, PlayCircle, QrCode } from "lucide-react"
import { motion } from "framer-motion"

export function CTA() {
  return (
    <section id="final-cta" className="py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary via-indigo-900 to-black rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-24 text-center space-y-8 md:space-y-10 relative overflow-hidden shadow-2xl"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-48 md:w-96 h-48 md:h-96 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 md:w-96 h-48 md:h-96 bg-primary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tight">Ilovani hozir yuklab oling</h2>
            <p className="text-white/80 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
              Muvaffaqiyatli startup sari birinchi qadamni qo'ying. Jamiyatimiz sizni kutmoqda.
            </p>
            
            <div className="pt-4 md:pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
              <Button size="lg" className="w-full sm:w-auto h-14 md:h-16 px-8 md:px-10 bg-white text-black hover:bg-white/90 font-bold text-lg group shadow-xl transition-all transform hover:scale-105">
                <Apple className="w-6 h-6 md:w-7 md:h-7 mr-3" />
                App Store
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 md:h-16 px-8 md:px-10 border-white/30 text-white hover:bg-white/10 font-bold text-lg group transition-all transform hover:scale-105">
                <PlayCircle className="w-6 h-6 md:w-7 md:h-7 mr-3" />
                Google Play
              </Button>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-8 md:pt-12 flex flex-col items-center gap-4 text-white/60"
            >
              <div className="p-3 md:p-4 bg-white rounded-xl md:rounded-2xl shadow-inner">
                <QrCode className="w-24 h-24 md:w-32 md:h-32 text-black" />
              </div>
              <p className="text-[10px] md:text-sm font-medium tracking-wide">Kamerangizni yo'naltiring va yuklab oling</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
