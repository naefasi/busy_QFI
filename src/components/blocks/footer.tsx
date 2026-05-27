import { Button } from "@/components/ui/button";

export function Footer() {
  const navigation = [
    { name: "The Problem", href: "#problem" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Institutions", href: "#institutions" },
    { name: "Industries", href: "#industries" },
    { name: "Why BusyQFI", href: "#why-busyqfi" },
  ];

  return (
    <footer className="flex flex-col items-center gap-14 pt-28 pb-12 lg:pt-32">
      <div className="container space-y-4 text-center max-w-2xl" id="waitlist">
        <span className="text-xs font-bold uppercase tracking-wider text-[#ff6a00]">
          Early Access
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Be first through the door
        </h2>
        <p className="text-muted-foreground mx-auto max-w-lg leading-relaxed text-balance">
          BusyQFI is currently in private development. Join the waitlist for priority access to our early beta release.
        </p>
        
        {/* Waitlist Form */}
        <form 
          onSubmit={(e) => { 
            e.preventDefault(); 
            alert("Thank you for joining the BusyQFI waitlist!"); 
          }} 
          className="mt-8 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
        >
          <input 
            type="email" 
            placeholder="Enter your work email" 
            required 
            className="flex h-11 w-full rounded-full border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#ff6a00] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Button type="submit" className="bg-[#ff6a00] hover:bg-[#e05d00] text-white rounded-full px-6 shrink-0 h-11">
            Join Waitlist
          </Button>
        </form>
      </div>

      <nav className="container flex flex-col items-center gap-4 border-t pt-10">
        <ul className="flex flex-wrap items-center justify-center gap-8">
          {navigation.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="font-medium text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col items-center gap-3 w-full">
        <img src="/logo-icon.png" className="h-10 w-auto" alt="BusyQFI Logo" />
        <p className="text-xs text-muted-foreground/60 text-center">
          BusyQFI © 2026 — Centralised compliance for South African business.
        </p>
      </div>
    </footer>
  );
}
