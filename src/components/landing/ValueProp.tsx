import Image from "next/image"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { BookOpen, Mic2, MessageSquare, LineChart } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const features = [
  {
    icon: BookOpen,
    title: "📚 Online kurslar",
    description: "Eng tajribali tadbirkorlardan amaliy bilimlar va strategiyalar to'plami.",
    imageId: "feature-courses"
  },
  {
    icon: Mic2,
    title: "🎤 Jonli webinarlar",
    description: "Haftalik jonli muloqotlar va savol-javob sessiyalarida ishtirok eting.",
    imageId: "feature-webinars"
  },
  {
    icon: MessageSquare,
    title: "💬 Community chat",
    description: "Boshqa asoschilar bilan fikr almashish va hamkorlik qilish uchun maxsus maydon.",
    imageId: "feature-chat"
  },
  {
    icon: LineChart,
    title: "📈 Shaxsiy rivojlanish",
    description: "Loyihangiz va shaxsiy o'sishingizni kuzatish uchun innovatsion vositalar.",
    imageId: "feature-growth"
  }
]

export function ValueProp() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Ilova ichida <span className="text-primary">nimalar bor?</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Bizning mobil ilovamiz startup asoschilari uchun barcha zarur vositalarni bitta joyga jamlagan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((f, i) => {
            const previewImage = PlaceHolderImages.find(img => img.id === f.imageId)
            return (
              <Card key={i} className="bg-card/30 border-white/5 hover:border-primary/50 transition-all duration-500 overflow-hidden group">
                <CardHeader className="p-8 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 mb-6 group-hover:scale-110 transition-transform">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white mb-2">{f.title}</CardTitle>
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    {f.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="mt-4 mx-8 rounded-t-xl border-x border-t border-white/10 bg-neutral-900/50 overflow-hidden aspect-[4/2.5] relative">
                    {previewImage && (
                      <Image 
                        src={previewImage.imageUrl}
                        alt={f.title}
                        fill
                        className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                        data-ai-hint={previewImage.imageHint}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}