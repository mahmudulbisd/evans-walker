import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Layers, Scale, FileText } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section - Split Screen */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row border-b border-border">
        <div className="lg:w-5/12 p-8 lg:p-20 flex flex-col justify-center bg-background relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#0A192F 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
          </div>

          <motion.div 
            initial="initial"
            animate="animate"
            variants={fadeIn}
            className="relative z-10"
          >
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-6 block">
              Est. 2001 — Huntington Beach, California
            </span>
            <h1 className="text-5xl lg:text-7xl font-heading font-bold tracking-tight leading-[0.9] mb-8 text-primary">
              Precision in<br />
              <span className="text-muted-foreground">Energy Valuation.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md">
              Evans & Walker provides definitive petroleum engineering, reserves estimation, and economic evaluation for the global energy sector.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="rounded-none h-14 px-8 text-sm uppercase tracking-widest font-mono bg-primary text-primary-foreground hover:bg-primary/90">
                  Request Consultation
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="rounded-none h-14 px-8 text-sm uppercase tracking-widest font-mono border-primary/20 hover:bg-primary/5">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="lg:w-7/12 bg-muted relative min-h-[400px] lg:min-h-auto">
          <img 
            src="/images/hero-main.png" 
            alt="Subsurface reservoir visualization" 
            className="absolute inset-0 w-full h-full object-cover grayscale-[20%] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
          
          {/* Technical Overlay */}
          <div className="absolute bottom-0 left-0 p-8 bg-background/90 backdrop-blur border-t border-r border-border max-w-xs hidden lg:block">
            <div className="grid grid-cols-2 gap-4 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
              <div>
                <span className="block text-primary font-bold">Depth</span>
                12,450 ft
              </div>
              <div>
                <span className="block text-primary font-bold">Pressure</span>
                8,200 psi
              </div>
              <div>
                <span className="block text-primary font-bold">Porosity</span>
                18.5%
              </div>
              <div>
                <span className="block text-primary font-bold">Permeability</span>
                250 mD
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction / Credibility */}
      <section className="py-24 px-8 lg:px-20 border-b border-border bg-background">
        <div className="max-w-4xl">
          <h2 className="text-3xl lg:text-4xl font-heading font-medium tracking-tight mb-12 leading-tight">
            We deliver independent, rigorous technical analysis for operators, financial institutions, and legal firms navigating complex energy assets.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-border pt-12">
            <div>
              <h3 className="font-mono text-4xl font-bold text-primary mb-2">$45B+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-mono">Assets Evaluated</p>
            </div>
            <div>
              <h3 className="font-mono text-4xl font-bold text-primary mb-2">40+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-mono">Years Experience</p>
            </div>
            <div>
              <h3 className="font-mono text-4xl font-bold text-primary mb-2">500+</h3>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-mono">Projects Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-border">
        {[
          {
            icon: Layers,
            title: "Reserves Estimation",
            desc: "SEC, PRMS, and SPE-compliant reporting for public and private entities."
          },
          {
            icon: BarChart3,
            title: "Property Appraisals",
            desc: "Fair market value assessments for acquisitions, divestitures, and financing."
          },
          {
            icon: Scale,
            title: "Litigation Support",
            desc: "Expert witness testimony and technical dispute resolution."
          },
          {
            icon: FileText,
            title: "Operations Analysis",
            desc: "Production optimization and reservoir management strategies."
          }
        ].map((service, i) => (
          <Link key={i} href="/services">
            <div className="group p-10 border-r border-b border-border hover:bg-muted/30 transition-colors cursor-pointer h-full flex flex-col justify-between">
              <div>
                <service.icon className="w-8 h-8 text-accent mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-heading font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center text-xs font-mono uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight className="ml-2 w-3 h-3" />
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Industries Served */}
      <section className="flex flex-col lg:flex-row min-h-[600px]">
        <div className="lg:w-1/2 bg-primary text-primary-foreground p-12 lg:p-24 flex flex-col justify-center">
          <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-6">
            Clientele
          </span>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-8 tracking-tight">
            Trusted by Industry Leaders
          </h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed mb-12 max-w-md">
            From independent operators to major financial institutions, our clients rely on our unbiased technical judgment for their most critical decisions.
          </p>
          <Link href="/industries">
            <Button variant="outline" className="self-start rounded-none border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary h-12 px-8 font-mono uppercase tracking-widest text-xs">
              View Industries
            </Button>
          </Link>
        </div>
        <div className="lg:w-1/2 relative bg-muted">
          <img 
            src="/images/services-bg.png" 
            alt="Geological strata texture" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent lg:hidden"></div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 lg:px-20 bg-background text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-heading font-medium mb-6">
            Ready to discuss your asset evaluation needs?
          </h2>
          <p className="text-muted-foreground mb-10">
            Contact our Huntington Beach office to schedule a preliminary consultation with our engineering team.
          </p>
          <Link href="/contact">
            <Button className="rounded-none h-14 px-10 text-sm uppercase tracking-widest font-mono bg-primary text-primary-foreground hover:bg-primary/90">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
