// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "BusyQFI — Centralised Business Compliance";
export const SITE_DESCRIPTION =
  "Apply to CIPC, SARS, DOL, CIDB, CSD, and more through one portal. We map your pathway, build your compliance pack, and track everything in a single dashboard.";

export const GITHUB_URL = "#";
export const WAITLIST_URL = "#waitlist";

export const SITE_METADATA = {
  title: {
    default: "BusyQFI — Centralised Business Compliance",
    template: "%s | BusyQFI",
  },
  description:
    "Apply to CIPC, SARS, DOL, CIDB, CSD, and more through one portal. We map your pathway, build your compliance pack, and track everything in a single dashboard.",
  keywords: [
    "BusyQFI",
    "business compliance South Africa",
    "CIPC registration online",
    "SARS tax registration",
    "DOL UIF registration",
    "CIDB registration",
    "CSD supplier database registration",
    "centralised compliance South Africa",
    "business compliance tracking",
    "South African business setup"
  ],
  authors: [{ name: "BusyQFI Team" }],
  creator: "BusyQFI",
  publisher: "BusyQFI",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/logo-icon.png", type: "image/png" },
    ],
    apple: [{ url: "/logo-icon.png", sizes: "180x180" }],
    shortcut: [{ url: "/logo-icon.png" }],
  },
  openGraph: {
    title: "BusyQFI — Centralised Business Compliance",
    description:
      "Apply to CIPC, SARS, DOL, CIDB, CSD, and more through one portal. We map your pathway, build your compliance pack, and track everything in a single dashboard.",
    siteName: "BusyQFI",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "BusyQFI Compliance Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BusyQFI — Centralised Business Compliance",
    description:
      "Apply to CIPC, SARS, DOL, CIDB, CSD, and more through one portal. We map your pathway, build your compliance pack, and track everything in a single dashboard.",
    images: ["/hero.png"],
    creator: "@busyqfi",
  },
};
