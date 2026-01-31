import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between p-6 border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <Link href="/">
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl tracking-tighter uppercase leading-none">Evans &</span>
            <span className="font-heading font-bold text-xl tracking-tighter uppercase leading-none text-muted-foreground">Walker</span>
          </div>
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-24 px-6 lg:hidden animate-in slide-in-from-top-10 fade-in duration-200">
          <nav className="flex flex-col gap-6">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                <span className={cn(
                  "text-3xl font-heading font-medium tracking-tight hover:text-accent transition-colors",
                  location === item.href ? "text-primary" : "text-muted-foreground"
                )}>
                  {item.label}
                </span>
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="mt-8 w-full text-lg py-6 rounded-none uppercase tracking-widest font-mono">
                Request Consultation
              </Button>
            </Link>
          </nav>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 h-screen sticky top-0 border-r border-border p-12 justify-between bg-sidebar">
        <div>
          <Link href="/">
            <div className="flex flex-col mb-16 cursor-pointer group">
              <span className="font-heading font-bold text-2xl tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">Evans &</span>
              <span className="font-heading font-bold text-2xl tracking-tighter uppercase leading-none text-muted-foreground group-hover:text-primary/70 transition-colors">Walker</span>
            </div>
          </Link>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "group flex items-center justify-between py-3 border-b border-transparent hover:border-border transition-all cursor-pointer",
                  location === item.href ? "text-primary border-border" : "text-muted-foreground"
                )}>
                  <span className="font-mono text-sm uppercase tracking-widest">{item.label}</span>
                  <ChevronRight className={cn(
                    "h-4 w-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0",
                    location === item.href && "opacity-100 translate-x-0"
                  )} />
                </div>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Headquarters</span>
            <p className="text-sm leading-relaxed">
              P.O. Box 672<br />
              Huntington Beach, CA 92648<br />
              United States
            </p>
          </div>
          
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Contact</span>
            <p className="text-sm leading-relaxed hover:text-accent transition-colors cursor-pointer">
              +1 (714) 658-6060
            </p>
            <p className="text-sm leading-relaxed hover:text-accent transition-colors cursor-pointer">
              info@evans-walker.com
            </p>
          </div>

          <p className="font-mono text-[10px] text-muted-foreground/50 uppercase">
            © {new Date().getFullYear()} Evans & Walker.<br />All Rights Reserved.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 relative">
        {children}
      </main>
    </div>
  );
}
