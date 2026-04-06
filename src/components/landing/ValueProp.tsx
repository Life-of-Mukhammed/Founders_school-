"use client"

import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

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
    <section id="features" className="py-24 md:py-32 bg-[#0B0F19] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-24 md:mb-32 space-y-4">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Founders School hamjamiyatida <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">nimalar bor?</span>
          </h2>
        </div>

        <div className="space-y-32 md:space-y-48">
          {features.map((f, i) => {
            const isEven = i % 2 === 0
            const image = PlaceHolderImages.find(img => img.id === f.imageId)
            
            return (
              <div 
                key={i} 
                className={cn(
                  "flex flex-col gap-16 md:gap-24 items-center",
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Text Content */}
                <div className={cn(
                  "flex-1 space-y-6 text-center md:text-left animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150",
                  !isEven && "md:pl-12"
                )}>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl mx-auto md:mx-0">
                    {f.description}
                  </p>
                </div>

                {/* Image Mockup */}
                <div className="flex-1 relative w-full group">
                  {/* Decorative Glow */}
                  <div className={cn(
                    "absolute -inset-10 md:-inset-20 bg-gradient-to-br rounded-full blur-[100px] opacity-20 transition-opacity duration-1000 group-hover:opacity-40",
                    f.accent
                  )}></div>
                  
                  <div className="relative aspect-[4/3] md:aspect-square w-full max-w-lg mx-auto">
                    {/* Shadow / Reflection */}
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-primary/20 blur-[50px] rounded-full"></div>
                    
                    <div className="relative h-full w-full bg-neutral-900/40 rounded-[2.5rem] border border-white/10 backdrop-blur-sm overflow-hidden group-hover:scale-[1.02] transition-transform duration-700 shadow-2xl p-4">
                      {image && (
                        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-neutral-900">
                          <Image 
                            src={image.imageUrl}
                            alt={f.title}
                            fill
                            className="object-contain transform transition-transform duration-1000 group-hover:scale-110"
                            data-ai-hint={image.imageHint}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
