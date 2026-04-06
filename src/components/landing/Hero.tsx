import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronRight, Users, Trophy, Rocket } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg")

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent text-xs font-semibold uppercase tracking-wider animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Rocket className="w-3 h-3" />
            Empowering the next generation of founders
          </div>
          
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            Flow Into Your Next <span className="text-accent">Breakthrough.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
            The world-class community for tech founders. Get the network, resources, and mentorship you need to scale from zero to exit.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <Button size="lg" className="h-12 px-8 bg-primary hover:bg-primary/90 text-white text-base group">
              Get Started for Free
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-border hover:bg-secondary text-base">
              View Membership Plans
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 pt-12 text-muted-foreground opacity-80">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">2,500+ Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">$500M+ Raised</span>
            </div>
          </div>
        </div>

        <div className="mt-16 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative rounded-xl overflow-hidden border border-border bg-card shadow-2xl">
            {heroImage && (
              <Image 
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={600}
                className="w-full object-cover transform transition duration-1000 group-hover:scale-105"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}