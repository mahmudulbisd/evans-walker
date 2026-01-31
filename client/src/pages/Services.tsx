import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "appraisals",
      title: "Property Appraisals & Evaluations",
      description: "We provide fair market value assessments for acquisitions, divestitures, and financing. Our evaluations are trusted by major banks and private equity firms for lending base determination.",
      details: [
        "Fair Market Value (FMV) Determination",
        "Acquisition & Divestiture Due Diligence",
        "Bank Loan Evaluations",
        "Estate & Gift Tax Appraisals"
      ]
    },
    {
      id: "reserves",
      title: "Reserves Estimation",
      description: "Comprehensive reserves reporting compliant with SEC, PRMS, and SPE standards. We help public and private companies accurately report their asset value to stakeholders.",
      details: [
        "SEC Year-End Reporting",
        "PRMS Compliant Reports",
        "Competent Person's Reports (CPR)",
        "Probabilistic & Deterministic Methods"
      ]
    },
    {
      id: "reservoir",
      title: "Reservoir Studies",
      description: "In-depth technical analysis of reservoir performance to optimize recovery and extend field life. We combine geological data with engineering principles to model complex subsurface behaviors.",
      details: [
        "Material Balance Analysis",
        "Decline Curve Analysis (DCA)",
        "Rate Transient Analysis (RTA)",
        "Reservoir Simulation Support"
      ]
    },
    {
      id: "production",
      title: "Production Engineering",
      description: "Operational analysis to identify bottlenecks and improve well performance. We analyze lift systems, surface facilities, and gathering networks.",
      details: [
        "Artificial Lift Optimization",
        "Nodal Analysis",
        "Production Forecasting",
        "Workover Recommendation"
      ]
    },
    {
      id: "litigation",
      title: "Litigation Support",
      description: "Expert witness testimony and technical consulting for legal disputes. Our engineers have testified in state and federal courts regarding royalty disputes, lease obligations, and damages.",
      details: [
        "Expert Witness Testimony",
        "Technical Dispute Resolution",
        "Royalty Audit Support",
        "Damage Calculations"
      ]
    }
  ];

  return (
    <div className="flex flex-col w-full animate-in fade-in duration-500">
      {/* Header */}
      <section className="bg-background py-20 px-8 lg:px-20 border-b border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-muted/30 -skew-x-12 translate-x-20 pointer-events-none"></div>
        <div className="max-w-4xl relative z-10">
          <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-4 block">
            Our Expertise
          </span>
          <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary tracking-tight mb-6">
            Comprehensive Engineering Services
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
            From the reservoir to the boardroom, we provide the technical data and financial insights required for high-stakes energy decisions.
          </p>
        </div>
      </section>

      {/* Services List */}
      <div className="flex flex-col">
        {services.map((service, index) => (
          <section key={service.id} id={service.id} className="flex flex-col lg:flex-row border-b border-border group">
            <div className="lg:w-1/3 p-8 lg:p-16 bg-muted/10 group-hover:bg-muted/30 transition-colors border-r border-border flex flex-col justify-center">
              <span className="font-mono text-4xl text-border font-bold mb-4 group-hover:text-accent transition-colors">
                0{index + 1}
              </span>
              <h2 className="text-2xl lg:text-3xl font-heading font-bold text-primary">
                {service.title}
              </h2>
            </div>
            <div className="lg:w-2/3 p-8 lg:p-16 flex flex-col justify-center">
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-3xl">
                {service.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.details.map((detail, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    <span className="text-sm font-medium text-primary">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="py-24 px-8 lg:px-20 bg-primary text-primary-foreground text-center relative overflow-hidden">
        <img 
          src="/images/services-bg.png" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay"
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl font-heading font-medium mb-6">
            Need a customized evaluation?
          </h2>
          <p className="text-primary-foreground/70 mb-10">
            Our team can tailor a scope of work to meet your specific project requirements and deadlines.
          </p>
          <Link href="/contact">
            <Button className="rounded-none h-14 px-10 text-sm uppercase tracking-widest font-mono bg-background text-primary hover:bg-background/90">
              Request Proposal
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
