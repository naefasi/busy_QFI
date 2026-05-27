import { Plus } from "lucide-react";

const institutions = [
  {
    acronym: "CIPC",
    fullName: "Companies and Intellectual Property Commission",
    category: "Registration",
    description: "Register your company, protect your intellectual property, and maintain statutory compliance.",
  },
  {
    acronym: "SARS",
    fullName: "South African Revenue Service",
    category: "Taxation",
    description: "Register for income tax, VAT, PAYE, and manage your tax obligations with SARS.",
  },
  {
    acronym: "DOL",
    fullName: "Department of Labour",
    category: "Labour Compliance",
    description: "Register for UIF, compensation fund, and meet your employer obligations under South African labour law.",
  },
  {
    acronym: "CIDB",
    fullName: "Construction Industry Development Board",
    category: "Construction",
    description: "Grade and register your construction enterprise to legally tender for government and private-sector projects.",
  },
  {
    acronym: "CSD",
    fullName: "Central Supplier Database",
    category: "Procurement",
    description: "Register as a supplier to do business with the South African government and state-owned entities.",
  },
];

export const Institutions = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30 border-y" id="institutions">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff6a00]">
            Institutions
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mt-3">
            Every body. One platform.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No more jumping between websites, remembering five passwords, or copying company info. We coordinate submissions across all primary SA entities.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {institutions.map((inst, index) => (
            <div 
              key={index} 
              className="p-6 rounded-2xl border bg-card hover:border-[#ff6a00]/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black tracking-wider text-foreground">
                    {inst.acronym}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#ff6a00]/10 text-[#ff6a00]">
                    {inst.category}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground text-md mb-2">
                  {inst.fullName}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {inst.description}
                </p>
              </div>
            </div>
          ))}

          {/* Coming Soon Card */}
          <div className="p-6 rounded-2xl border border-dashed bg-card/20 flex flex-col items-center justify-center text-center group py-12">
            <div className="p-3 rounded-full bg-muted text-muted-foreground mb-4">
              <Plus className="size-6" />
            </div>
            <h3 className="font-semibold text-foreground text-lg mb-1">
              More coming soon
            </h3>
            <p className="text-muted-foreground text-sm max-w-[200px]">
              We're continuously integrating additional compliance bodies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
