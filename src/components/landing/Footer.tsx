import Link from "next/link"
import { Rocket, Twitter, Linkedin, Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-1 rounded-lg">
                <Rocket className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-headline font-bold text-lg tracking-tight">FoundersFlow</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The premium growth community for high-impact technology founders.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors"><Github className="w-5 h-5" /></Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase text-xs tracking-widest">Community</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-accent transition-colors">Membership</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Success Stories</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Resources</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Events</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Manifesto</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Press</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white uppercase text-xs tracking-widest">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Code of Conduct</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 FoundersFlow Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <p>Made for Founders by Founders.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}