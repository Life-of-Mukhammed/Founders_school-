"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Rocket } from "lucide-react"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:bg-primary/90 transition-colors">
            <Rocket className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">FoundersFlow</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#value" className="hover:text-accent transition-colors">Value</Link>
          <Link href="#success" className="hover:text-accent transition-colors">Success Stories</Link>
          <Link href="#partners" className="hover:text-accent transition-colors">Partners</Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex hover:text-accent">Login</Button>
          <Button className="bg-primary hover:bg-primary/90 text-white border-none">
            Join Now
          </Button>
        </div>
      </div>
    </nav>
  )
}