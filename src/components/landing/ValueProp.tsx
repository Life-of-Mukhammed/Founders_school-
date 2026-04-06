"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const features = [
  {
    title: "Onlayn kurslar va amaliy qo‘llanmalar",
    description: "Startup Garage mutaxassislari tomonidan tayyorlangan real tajribaga asoslangan kurslar va qo‘llanmalar. Har bir dars – asoschining amalda o‘z biznesini boshlashi uchun zarur vosita.",
    imageId: "feature-courses",
    accent: "from-blue-600/20 to-indigo-600/20"
  },
  {
    title: "Vebinarlar va jonli ekspert sessiyalari",
    description: "Har hafta tajribali tadbirkorlar, investorlar va mentorlar bilan jonli muloqotlar. Savol-javoblar, insaytlar va eksklyuziv bilimlar faqat hamjamiyat a’zolari uchun.",
    imageId: "feature-webinars",
    accent: "from-purple-600/20 to-blue-600/20"
  },
  {
    title: "A’zolar suhbati va hamkasblar bilan muhokamalar",
    description: "O‘xshash yo‘ldan ketayotgan asoschilar bilan yopiq guruhlar va forumlarda muloqot. Fikr almashish, muammolarga yechim topish va bir-biringizni ilhomlantirish imkoniyati.",
    imageId: "feature-chat",
    accent: "from-indigo-600/20 to-purple-600/20"
  },
  {
    title: "Shaxsiy va professional rivojlanish",
    description: "Startup asoschisi sifatida o‘sishingiz uchun liderlik, vaqtni boshqarish, muomala va moliyaviy savodxonlik kabi ko‘nikmalarni mustahkamlovchi resurslar.",
    imageId: "feature-growth",
    accent: "from-cyan-600/20 to-blue-600/20"
  }
]

export function ValueProp() {
  return (
    <section id="features" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-24 md:mb-32 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Founders School hamjamiyatida <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">nimalar bor?</span>
          </h2>
        </motion.div>

        <div className="space-y-32 md:space-y-48">
          {features.map((f, i) => {
            const isEven = i % 2 === 0
            const image = PlaceHolderImages.find(img => img.id === f.imageId)
            
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={cn(
                  "flex flex-col gap-16 md:gap-24 items-center",
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Text Content */}
                <div className={cn(
                  "flex-1 space-y-6 text-center md:text-left",
                  !isEven && "md:pl-12"
                )}>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl mx-auto md:mx-0">
                    {f.description}
                  </p>
                </div>

                {/* Image Mockup */}
                <div className="flex-1 relative w-full group">
                  <div className={cn(
                    "absolute -inset-10 md:-inset-20 bg-gradient-to-br rounded-full blur-[100px] opacity-10 transition-opacity duration-1000 group-hover:opacity-30",
                    f.accent
                  )}></div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.05, rotate: isEven ? 2 : -2 }}
                    className="relative aspect-[4/3] md:aspect-square w-full max-w-lg mx-auto"
                  >
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-primary/10 blur-[50px] rounded-full"></div>
                    
                    <div className="relative h-full w-full bg-card/50 rounded-[2.5rem] border border-border/50 backdrop-blur-sm overflow-hidden shadow-2xl p-4">
                      {image && (
                        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-muted">
                          <Image 
                            src={image.imageUrl}
                            alt={f.title}
                            fill
                            className="object-contain"
                            data-ai-hint={image.imageHint}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}