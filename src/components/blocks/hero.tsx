import {
  ArrowRight,
  Clock,
  FileText,
  Building,
  ShieldCheck
} from "lucide-react";

import { DashedLine } from "@/components/dashed-line";
import { Button } from "@/components/ui/button";

const institutionsList = [
  {
    name: "CIPC",
    label: "Company Registration",
    status: "Completed",
    statusClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    icon: Building,
  },
  {
    name: "SARS",
    label: "Tax & VAT Status",
    status: "Completed",
    statusClass: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    icon: ShieldCheck,
  },
  {
    name: "DOL",
    label: "UIF & Labour Compliance",
    status: "In Progress",
    statusClass: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    icon: Clock,
  },
  {
    name: "CIDB",
    label: "Construction Grading",
    status: "Ready to Submit",
    statusClass: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    icon: FileText,
  },
  {
    name: "CSD",
    label: "Central Supplier Database",
    status: "Queued",
    statusClass: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
    icon: Building,
  },
];

export const Hero = () => {
  return (
    <section className="py-28 lg:py-32 lg:pt-44" id="hero">
      <div className="container flex flex-col justify-between gap-8 md:gap-14 lg:flex-row lg:gap-20">
        {/* Left side - Main content */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-foreground max-w-160 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            One portal.<br />
            Every institution.<br />
            <span className="text-[#ff6a00]">Zero confusion.</span>
          </h1>

          <p className="text-muted-foreground text-lg mt-6 leading-relaxed max-w-xl">
            BusyQFI centralises your business compliance journey. Submit your information once, and we build your packs, map your industry pathways, and track status across <strong className="text-foreground">CIPC, SARS, DOL, CIDB, and CSD</strong> in real-time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#waitlist">
              <Button size="lg" className="bg-[#ff6a00] hover:bg-[#e05d00] text-white px-8 rounded-full shadow-lg shadow-orange-500/10">
                Join the Waitlist
              </Button>
            </a>
            <a href="#how-it-works">
              <Button
                variant="outline"
                className="h-11 px-6 rounded-full border-muted-foreground/20 hover:bg-accent/50 gap-2"
              >
                See How It Works
                <ArrowRight className="size-4" />
              </Button>
            </a>
          </div>
        </div>

        {/* Right side - Visual list of South African Institutions */}
        <div className="relative flex flex-1 flex-col justify-center space-y-4 max-lg:pt-10 lg:pl-10">
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          
          <div className="space-y-3 lg:pl-6">
            <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-4">
              Central compliance tracking
            </h3>
            
            {institutionsList.map((inst) => {
              const Icon = inst.icon;
              return (
                <div 
                  key={inst.name} 
                  className="flex items-center justify-between p-3.5 rounded-xl border bg-card/50 backdrop-blur-xs hover:bg-card transition-colors duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-muted text-foreground/80 shrink-0">
                      <Icon className="size-4.5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm flex items-center gap-2">
                        {inst.name}
                        <span className="text-xs font-normal text-muted-foreground hidden sm:inline">— {inst.label}</span>
                      </h4>
                    </div>
                  </div>
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${inst.statusClass}`}>
                    {inst.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Concept Dashboard Mockup Image */}
      <div className="mt-12 max-lg:h-[400px] max-lg:overflow-hidden md:mt-20 lg:container lg:mt-24">
        <div className="relative w-full rounded-2xl overflow-hidden border border-muted/50 shadow-2xl">
          <img
            src="/hero.png"
            alt="BusyQFI compliance tracking dashboard"
            className="w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
