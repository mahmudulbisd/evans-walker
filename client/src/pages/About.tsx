import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="flex flex-col w-full animate-in fade-in duration-500">
      {/* Header */}
      <section className="bg-muted py-20 px-8 lg:px-20 border-b border-border">
        <div className="max-w-4xl">
          <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-4 block">
            About the Firm
          </span>
          <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary tracking-tight mb-6">
            Over Two Decades of Technical Excellence
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Evans & Walker was founded on a simple principle: provide uncompromised, rigorous engineering analysis to the energy sector.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex flex-col lg:flex-row">
        <div className="lg:w-2/3 p-8 lg:p-20 border-r border-border">
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <h3 className="text-primary font-heading text-2xl mb-6">Our History</h3>
            <p className="mb-8">
              Established in 2001 in Huntington Beach, California, Evans & Walker began as a specialized reservoir engineering firm serving independent operators. Over the last two decades, we have expanded our scope to cover every major basin in North America and select international plays.
            </p>
            <p className="mb-12">
              Our firm has weathered every industry cycle, providing stable, long-term perspective when the market is volatile. We have evaluated over $45 billion in assets and provided expert testimony in landmark litigation cases.
            </p>

            <h3 className="text-primary font-heading text-2xl mb-6">Our Mission</h3>
            <p className="mb-8">
              To provide the energy industry with engineering and financial evaluations that stand up to the highest scrutiny. We believe that accurate data is the foundation of every successful energy project.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 not-prose">
              <div className="p-6 bg-muted/30 border border-border">
                <h4 className="font-heading font-bold text-primary mb-2">Independence</h4>
                <p className="text-sm">We maintain strict independence from all transaction outcomes, ensuring our reports are unbiased and objective.</p>
              </div>
              <div className="p-6 bg-muted/30 border border-border">
                <h4 className="font-heading font-bold text-primary mb-2">Precision</h4>
                <p className="text-sm">We utilize industry-leading software and proprietary workflows to deliver granular, accurate results.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Image */}
        <div className="lg:w-1/3 relative min-h-[400px] lg:min-h-auto bg-muted">
          <img 
            src="/images/about-firm.png" 
            alt="Evans & Walker Office" 
            className="absolute inset-0 w-full h-full object-cover grayscale-[10%]"
          />
          <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
        </div>
      </section>

      {/* Team / Leadership Placeholder */}
      <section className="py-20 px-8 lg:px-20 border-t border-border bg-background">
        <h2 className="text-3xl font-heading font-bold text-primary mb-12">Leadership</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Robert Evans, P.E.", role: "Managing Partner", exp: "24 Years Experience" },
            { name: "Sarah Walker, P.E.", role: "Partner, Reservoir Engineering", exp: "20 Years Experience" },
            { name: "Michael Chen", role: "Director of Geology", exp: "15 Years Experience" },
          ].map((person, i) => (
            <div key={i} className="group">
              <div className="aspect-[4/5] bg-muted mb-6 relative overflow-hidden">
                {/* Placeholder for headshot */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 font-mono text-xs text-primary/50 uppercase tracking-widest">
                  [Image Placeholder]
                </div>
              </div>
              <h3 className="text-xl font-heading font-bold text-primary">{person.name}</h3>
              <p className="text-accent font-medium mb-1">{person.role}</p>
              <p className="text-sm text-muted-foreground font-mono uppercase tracking-wider">{person.exp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-16 px-8 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl font-heading font-bold mb-2">Partner with Evans & Walker</h2>
          <p className="text-primary-foreground/70">Leverage our expertise for your next evaluation.</p>
        </div>
        <Link href="/contact">
          <Button variant="outline" className="rounded-none border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary h-12 px-8 font-mono uppercase tracking-widest text-xs">
            Contact Us
          </Button>
        </Link>
      </section>
    </div>
  );
}
