import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Building2, Gavel, Landmark, Pickaxe } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: Pickaxe,
      title: "Oil & Gas Operators",
      desc: "We support E&P companies of all sizes, from independent operators to majors. Our work helps optimize development plans, secure financing, and ensure regulatory compliance.",
      points: ["Reserves Booking", "Field Development Planning", "A&D Support"]
    },
    {
      icon: Landmark,
      title: "Financial Institutions",
      desc: "Banks, private equity firms, and family offices rely on our independent evaluations to assess risk and determine borrowing bases for energy loans.",
      points: ["Loan Value Determination", "Investment Due Diligence", "Risk Assessment"]
    },
    {
      icon: Gavel,
      title: "Law Firms",
      desc: "We provide technical expertise for complex energy litigation. Our engineers simplify complex technical concepts for judges and juries.",
      points: ["Expert Witness", "Royalty Disputes", "Environmental Litigation"]
    },
    {
      icon: Building2,
      title: "Mineral & Royalty Owners",
      desc: "We help mineral owners understand the true value of their assets, verify royalty payments, and negotiate fair lease terms.",
      points: ["Asset Valuation", "Royalty Audits", "Lease Negotiation"]
    }
  ];

  return (
    <div className="flex flex-col w-full animate-in fade-in duration-500">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-20 px-8 lg:px-20 border-b border-primary-foreground/10">
        <div className="max-w-4xl">
          <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-4 block">
            Sectors Served
          </span>
          <h1 className="text-4xl lg:text-6xl font-heading font-bold tracking-tight mb-6">
            Industry-Wide Trust
          </h1>
          <p className="text-xl text-primary-foreground/70 leading-relaxed max-w-2xl">
            Our independent analysis serves as the bridge between technical reality and financial decision-making across the energy spectrum.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {industries.map((industry, i) => (
          <div key={i} className="p-12 lg:p-20 border-b border-r border-border hover:bg-muted/20 transition-colors">
            <industry.icon className="w-12 h-12 text-accent mb-8" strokeWidth={1} />
            <h2 className="text-2xl font-heading font-bold text-primary mb-4">
              {industry.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {industry.desc}
            </p>
            <ul className="space-y-3">
              {industry.points.map((point, j) => (
                <li key={j} className="flex items-center gap-3 text-sm font-medium text-primary">
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="py-24 px-8 lg:px-20 bg-muted border-t border-border">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-heading font-bold text-primary mb-4">
              Serving Clients Globally
            </h2>
            <p className="text-muted-foreground">
              While headquartered in Houston, our experience spans the Permian, Eagle Ford, Bakken, Marcellus, and international basins in South America and the North Sea.
            </p>
          </div>
          <Link href="/contact">
            <Button className="rounded-none h-14 px-10 text-sm uppercase tracking-widest font-mono bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap">
              Start a Conversation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
