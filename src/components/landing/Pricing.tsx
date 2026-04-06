
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ShieldCheck, Zap, Crown, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Free",
    monthlyPrice: "0",
    yearlyPrice: "0",
    description: "Boshlang'ich xavfsizlik xizmati",
    features: [
      "Basic security alerts",
      "Limited support",
      "Community access"
    ],
    badge: "Starter",
    buttonText: "Get Started",
    icon: ShieldCheck,
    highlight: false,
  },
  {
    name: "Monthly",
    monthlyPrice: "100,000",
    yearlyPrice: "80,000",
    description: "To'liq himoya va tezkor javob",
    features: [
      "24/7 patrol monitoring",
      "Fast response team",
      "Real-time mobile alerts",
      "Priority support"
    ],
    badge: "Most Popular",
    buttonText: "Subscribe Now",
    icon: Zap,
    highlight: true,
  },
  {
    name: "Yearly",
    monthlyPrice: "1,000,000",
    yearlyPrice: "833,333",
    description: "Maksimal xavfsizlik va VIP xizmat",
    features: [
      "Everything in Monthly",
      "Dedicated security officer",
      "Advanced protection system",
      "VIP support"
    ],
    badge: "Best Value",
    buttonText: "Subscribe & Save",
    icon: Crown,
    highlight: false,
    discount: "Save 20%"
  }
]

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-white dark:bg-slate-950">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900 dark:text-white uppercase"
          >
            Simple & Affordable <br />
            <span className="text-primary">Protection Plans</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 dark:text-slate-400 font-medium"
          >
            Choose the plan that fits your needs
          </motion.p>

          {/* Pricing Toggle */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <span className={cn("text-sm font-bold uppercase tracking-widest transition-colors", !isYearly ? "text-primary" : "text-slate-400")}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-16 h-8 rounded-full bg-slate-200 dark:bg-slate-800 p-1 transition-colors"
            >
              <motion.div 
                animate={{ x: isYearly ? 32 : 0 }}
                className="w-6 h-6 rounded-full bg-primary shadow-lg"
              />
            </button>
            <span className={cn("text-sm font-bold uppercase tracking-widest transition-colors", isYearly ? "text-primary" : "text-slate-400")}>Yearly</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={cn(
                "relative rounded-[2.5rem] p-10 flex flex-col justify-between transition-all duration-500",
                plan.highlight 
                  ? "bg-primary text-white shadow-[0_40px_80px_-15px_rgba(59,130,246,0.3)] scale-105 z-10" 
                  : "bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white"
              )}
            >
              {/* Badge */}
              <div className="flex justify-between items-start mb-8">
                <span className={cn(
                  "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                  plan.highlight ? "bg-white/20 border-white/30 text-white" : "bg-primary/10 border-primary/20 text-primary"
                )}>
                  {plan.badge}
                </span>
                <plan.icon className={cn("w-6 h-6", plan.highlight ? "text-white" : "text-primary")} />
              </div>

              <div className="space-y-6 flex-grow">
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black">
                      {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-xs font-bold opacity-60 uppercase tracking-widest">UZS / {isYearly && plan.name === "Yearly" ? "Year" : "Month"}</span>
                  </div>
                  {plan.discount && isYearly && (
                    <p className="text-xs font-bold text-green-400 mt-2 uppercase tracking-widest">{plan.discount}</p>
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t border-current/10">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className={cn("w-4 h-4 shrink-0", plan.highlight ? "text-white" : "text-primary")} />
                      <span className="text-sm font-medium opacity-80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                size="lg" 
                className={cn(
                  "mt-10 h-14 rounded-full font-bold text-sm uppercase tracking-widest group shadow-xl",
                  plan.highlight 
                    ? "bg-white text-primary hover:bg-white/90" 
                    : "bg-primary text-white hover:bg-primary/90"
                )}
              >
                {plan.buttonText}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section Below */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center p-12 rounded-[2.5rem] bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-2xl space-y-8"
        >
          <h3 className="text-3xl md:text-4xl font-black tracking-tight uppercase">Your safety starts today</h3>
          <p className="max-w-xl mx-auto opacity-70 font-medium">Bizning professional xavfsizlik hamjamiyatimizga qo'shiling va oilangizni eng yuqori darajada himoya qiling.</p>
          <Button size="lg" className="h-14 px-10 rounded-full bg-primary text-white hover:bg-primary/90 font-bold uppercase tracking-widest group shadow-2xl">
            Get Protected
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
