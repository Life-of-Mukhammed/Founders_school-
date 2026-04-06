"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Rocket } from "lucide-react"

export function Navbar() {
  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Founders Community</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Button 
            onClick={scrollToCTA}
            className="bg-primary hover:bg-primary/90 text-white border-none font-semibold shadow-lg shadow-primary/20"
          >
            Download App
          </Button>
        </div>
      </div>
    </nav>
  )
}