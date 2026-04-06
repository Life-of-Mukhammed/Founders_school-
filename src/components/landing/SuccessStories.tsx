import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const testimonials = [
  {
    quote: "FoundersFlow was the missing piece in our seed round strategy. The mentorship alone saved us months of trial and error.",
    name: "Alex Rivera",
    role: "CEO at Nexa Systems",
    imageId: "founder-1"
  },
  {
    quote: "The quality of the network is unparalleled. I've found my co-founder and first three hires through this community.",
    name: "Sarah Chen",
    role: "Founder of LucidAI",
    imageId: "founder-2"
  },
  {
    quote: "Most founder groups are just noise. FoundersFlow is pure signal. It's the highest ROI time I spend each week.",
    name: "Marcus Thorne",
    role: "CTO at HyperScale",
    imageId: "founder-3"
  }
]

export function SuccessStories() {
  return (
    <section id="success" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-white">Member <span className="text-accent">Success.</span></h2>
          <p className="text-muted-foreground text-lg">Real founders, real results. See how our members are changing the world.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => {
            const founderImage = PlaceHolderImages.find(img => img.id === t.imageId)
            return (
              <Card key={i} className="bg-card border-border relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500"></div>
                <CardContent className="p-8 space-y-6">
                  <p className="text-lg italic text-foreground/90 leading-relaxed">"{t.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-primary/20">
                      {founderImage && (
                        <Image 
                          src={founderImage.imageUrl} 
                          alt={t.name}
                          fill
                          className="object-cover"
                          data-ai-hint={founderImage.imageHint}
                        />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{t.name}</h4>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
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