import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Lightbulb, TrendingUp, ShieldCheck } from "lucide-react"

const benefits = [
  {
    icon: Users,
    title: "Curated Networking",
    description: "Connect with high-signal founders at your stage. No fluff, just authentic relationships."
  },
  {
    icon: Lightbulb,
    title: "Expert Mentorship",
    description: "Weekly office hours with unicorn founders and top-tier VCs to solve your hardest problems."
  },
  {
    icon: TrendingUp,
    title: "Scaling Resources",
    description: "Exclusive playbooks, perks, and hiring pipelines designed to accelerate your growth."
  },
  {
    icon: ShieldCheck,
    title: "Safe Space for Scale",
    description: "A vetted, private environment to share vulnerabilities and get real feedback from peers."
  }
]

export function ValueProp() {
  return (
    <section id="value" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight">Everything You Need to <span className="text-accent">Win.</span></h2>
          <p className="text-muted-foreground text-lg">Building a company is lonely. Scaling one doesn't have to be. We provide the structural support for your journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <Card key={i} className="bg-card border-border hover:border-primary/50 transition-all hover:-translate-y-1 duration-300">
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                  <benefit.icon className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="font-headline text-xl">{benefit.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}