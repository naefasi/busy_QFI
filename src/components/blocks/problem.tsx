import { Copy, EyeOff, Map, AlertTriangle } from "lucide-react";

const problems = [
  {
    title: "Drowning in duplicate paperwork",
    description: "Every institution demands the same information in a different format. You fill it in again and again, and still make mistakes.",
    icon: Copy,
  },
  {
    title: "Opaque wait times",
    description: "You submit and then you wait — with no visibility into where your application sits or what's holding it up.",
    icon: EyeOff,
  },
  {
    title: "No clear compliance roadmap",
    description: "Every industry has its own requirements. Without a guide, businesses miss critical registrations or apply in the wrong order.",
    icon: Map,
  },
  {
    title: "Costly errors and re-submissions",
    description: "A single wrong field can set you back weeks and trigger penalties. Corrections are expensive — in time and money.",
    icon: AlertTriangle,
  },
];

export const Problem = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30 border-y" id="problem">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff6a00]">
            The Problem
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mt-3">
            Compliance is broken for South African businesses
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Government registration isn't designed for the business owner. BusyQFI is.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((prob, index) => {
            const Icon = prob.icon;
            return (
              <div 
                key={index} 
                className="p-6 rounded-2xl border bg-card hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 group"
              >
                <div className="p-3 w-fit rounded-xl bg-[#ff6a00]/5 text-[#ff6a00] group-hover:bg-[#ff6a00] group-hover:text-white transition-colors duration-300 shrink-0">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mt-5 mb-2">
                  {prob.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {prob.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
