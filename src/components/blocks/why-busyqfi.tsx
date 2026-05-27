import { Check, Compass, Eye, ShieldAlert } from "lucide-react";

const pillars = [
  {
    title: "Single source of truth",
    description: "One intake, infinite applications. Your business data lives in one place and flows securely to every institution that needs it.",
    icon: Check,
  },
  {
    title: "Tailored pathways",
    description: "No guesswork. BusyQFI automatically maps the exact registration sequence and documents your industry requires.",
    icon: Compass,
  },
  {
    title: "Full visibility",
    description: "Real-time dashboard tracking across every submission. Know exactly where you stand and what is outstanding, always.",
    icon: Eye,
  },
  {
    title: "Compliance confidence",
    description: "Built-in validation checks reduce errors, rejections, and re-submissions — keeping your business running without delays.",
    icon: ShieldAlert,
  },
];

export const WhyBusyQFI = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30 border-y" id="why-busyqfi">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff6a00]">
            Why BusyQFI
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mt-3">
            Compliance, finally built for the business owner
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className="flex-none p-3 h-fit rounded-xl bg-card border text-[#ff6a00] shadow-sm">
                  <Icon className="size-5 shrink-0" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-xl">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
