import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-primary rounded-3xl p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-background/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 space-y-6">
            <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-white tracking-tight">Ready to Scale Your Vision?</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Applications are currently open for our Spring cohort. Join the network that turns founders into leaders.
            </p>
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-14 px-10 bg-accent hover:bg-accent/90 text-primary font-bold text-lg group shadow-xl">
                Apply to Join
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost" className="h-14 px-10 text-white hover:bg-white/10 text-lg">
                Talk to a Member
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}