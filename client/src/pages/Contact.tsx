import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col w-full animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Contact Info & Form */}
        <div className="lg:w-1/2 p-8 lg:p-20 flex flex-col bg-background">
          <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-4 block">
            Get in Touch
          </span>
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-primary tracking-tight mb-12">
            Contact Us
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-bold mb-1">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="uppercase tracking-wider text-xs">Office</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                P.O. Box 672<br />
                Huntington Beach, CA 92648
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-bold mb-1">
                <Phone className="w-4 h-4 text-accent" />
                <span className="uppercase tracking-wider text-xs">Phone</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                +1 (714) 658-6060
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-bold mb-1">
                <Mail className="w-4 h-4 text-accent" />
                <span className="uppercase tracking-wider text-xs">Email</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                info@evans-walker.com
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-bold mb-1">
                <Clock className="w-4 h-4 text-accent" />
                <span className="uppercase tracking-wider text-xs">Hours</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Mon-Fri: 8:00 AM - 6:00 PM CST
              </p>
            </div>
          </div>

          <form className="space-y-6 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">First Name</label>
                <Input className="rounded-none border-border bg-muted/20 focus:border-primary" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Last Name</label>
                <Input className="rounded-none border-border bg-muted/20 focus:border-primary" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Email Address</label>
              <Input type="email" className="rounded-none border-border bg-muted/20 focus:border-primary" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Subject</label>
              <select className="flex h-10 w-full rounded-none border border-border bg-muted/20 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option>General Inquiry</option>
                <option>Request Proposal</option>
                <option>Career Opportunity</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Message</label>
              <Textarea className="rounded-none border-border bg-muted/20 focus:border-primary min-h-[150px]" />
            </div>

            <Button className="w-full rounded-none h-12 uppercase tracking-widest font-mono bg-primary text-primary-foreground hover:bg-primary/90">
              Send Message
            </Button>
          </form>
        </div>

        {/* Map / Visual Side */}
        <div className="lg:w-1/2 bg-muted relative min-h-[400px] lg:min-h-auto">
          <img 
            src="/images/contact-bg.png" 
            alt="Industrial Abstract" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-primary/20"></div>
          
          {/* Stylized Map Overlay */}
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="bg-background/90 backdrop-blur p-8 border border-border max-w-sm w-full shadow-2xl">
              <div className="aspect-video bg-muted mb-4 relative overflow-hidden border border-border/50">
                {/* Abstract Map Representation */}
                <div className="absolute inset-0 opacity-20" 
                     style={{ backgroundImage: 'radial-gradient(#0A192F 1px, transparent 1px)', backgroundSize: '10px 10px' }}>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <MapPin className="w-8 h-8 text-destructive drop-shadow-lg" fill="currentColor" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-primary text-lg mb-1">Houston Headquarters</h3>
              <p className="text-sm text-muted-foreground">Located in the heart of the Energy Corridor.</p>
              <Button variant="link" className="p-0 h-auto mt-4 text-accent font-mono text-xs uppercase tracking-wider">
                Get Directions →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
