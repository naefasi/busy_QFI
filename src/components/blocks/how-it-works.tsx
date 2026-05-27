import { ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Intake",
    description: "Tell us about your business once. Industry, structure, directors, location — entered into a single guided form.",
  },
  {
    step: "02",
    title: "Pathway Mapping",
    description: "We identify which institutions apply to your industry and sequence the correct order of registration.",
  },
  {
    step: "03",
    title: "Pack Building",
    description: "BusyQFI compiles your documents, fills in forms, and assembles a submission-ready pack for each institution.",
  },
  {
    step: "04",
    title: "Dashboard Tracking",
    description: "Monitor every submission in real time — statuses, outstanding items, and next steps — from one central dashboard.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 lg:py-28" id="how-it-works">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff6a00]">
            How It Works
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mt-3">
            From intake to approval — we handle the path
          </h2>
        </div>

        {/* Horizontal/Vertical Steps Layout */}
        <div className="grid gap-8 lg:grid-cols-4 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[34px] left-[40px] right-[40px] h-[2px] bg-border z-0" />

          {steps.map((item, index) => (
            <div key={item.step} className="relative z-10 flex flex-col items-start group">
              {/* Step indicator circle */}
              <div className="w-[70px] h-[70px] rounded-full border bg-card flex items-center justify-center font-bold text-lg text-[#ff6a00] group-hover:border-[#ff6a00] group-hover:bg-[#ff6a00]/5 transition-all duration-300 shadow-md">
                {item.step}
              </div>

              {/* Step contents */}
              <h3 className="font-bold text-foreground text-xl mt-6 mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
