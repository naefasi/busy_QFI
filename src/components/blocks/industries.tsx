import { 
  Hammer, 
  ShoppingBag, 
  Briefcase, 
  Cpu, 
  HeartPulse, 
  Factory, 
  Sprout, 
  Coins, 
  Palmtree, 
  Truck, 
  GraduationCap, 
  Palette 
} from "lucide-react";

const industries = [
  { label: "Construction", icon: Hammer },
  { label: "Retail & Wholesale", icon: ShoppingBag },
  { label: "Professional Services", icon: Briefcase },
  { label: "Technology & Software", icon: Cpu },
  { label: "Healthcare & Biotech", icon: HeartPulse },
  { label: "Manufacturing", icon: Factory },
  { label: "Agriculture & Forestry", icon: Sprout },
  { label: "Financial Services", icon: Coins },
  { label: "Hospitality & Tourism", icon: Palmtree },
  { label: "Transport & Logistics", icon: Truck },
  { label: "Education & Training", icon: GraduationCap },
  { label: "Media & Creative", icon: Palette },
];

export const Industries = () => {
  return (
    <section className="py-20 lg:py-28" id="industries">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff6a00]">
            Industries
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mt-3">
            Built for your industry, not just your business
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every industry carries unique registration and compliance requirements. BusyQFI understands the difference and designs a targeted pathway for your specific market.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {industries.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <div 
                key={index} 
                className="flex flex-col items-center justify-center p-6 rounded-2xl border bg-card hover:bg-muted/30 hover:border-[#ff6a00]/20 text-center transition-all duration-200 group"
              >
                <div className="p-3.5 rounded-full bg-muted text-muted-foreground group-hover:bg-[#ff6a00]/10 group-hover:text-[#ff6a00] transition-colors duration-200">
                  <Icon className="size-5 shrink-0" />
                </div>
                <span className="text-sm font-semibold text-foreground mt-4 leading-tight">
                  {ind.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
