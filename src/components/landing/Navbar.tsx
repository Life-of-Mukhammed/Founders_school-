"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Rocket, Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { useTheme } from "@/components/ThemeProvider"
import { motion } from "framer-motion"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToCTA = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 py-4 md:px-8",
        isScrolled 
          ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-sm" 
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <Link 
          href="/" 
          className="flex items-center gap-3 group transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-primary/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-primary to-indigo-600 p-2 rounded-xl shadow-lg shadow-primary/20 transform transition-transform group-hover:rotate-12">
              <Rocket className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-lg md:text-xl tracking-tight text-foreground">
              Founders Community
            </span>
            <span className="text-[10px] md:text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
              by <span className="text-primary/80">Startup Garage</span>
            </span>
          </div>
        </Link>
        
        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-primary transition-colors">Xususiyatlar</Link>
            <Link href="#partners" className="hover:text-primary transition-colors">Hamkorlar</Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full w-10 h-10 hover:bg-primary/10"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5 text-slate-700" />
            )}
          </Button>
          
          <Button 
            onClick={scrollToCTA}
            className="relative group bg-primary hover:bg-primary/90 text-white border-none font-bold px-6 py-5 rounded-full shadow-xl shadow-primary/20 overflow-hidden transition-all active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              Download App
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:animate-shimmer transition-transform"></div>
          </Button>
        </div>
      </div>
    </nav>
  )
}