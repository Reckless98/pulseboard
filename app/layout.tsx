import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { Providers } from "@/components/site/providers";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pulseboard.example.com"),
  title: {
    default: "PulseBoard",
    template: "%s | PulseBoard",
  },
  description:
    "A warm, fast team pulse tracker for daily mood check-ins, blockers, and people-ops reporting.",
  applicationName: "PulseBoard",
  keywords: [
    "team pulse",
    "mood tracker",
    "employee engagement",
    "people ops",
    "manager dashboard",
  ],
  openGraph: {
    title: "PulseBoard",
    description:
      "Daily team check-ins, mood trends, blocker visibility, and weekly reports for remote and hybrid teams.",
    siteName: "PulseBoard",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseBoard",
    description:
      "Daily team check-ins, mood trends, blocker visibility, and weekly reports for remote and hybrid teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-foreground selection:bg-amber-200/70 selection:text-stone-900">
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,_rgba(249,173,92,0.24),_transparent_58%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-28 -z-10 h-[38rem] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.74),_transparent_62%)] dark:bg-[radial-gradient(circle_at_center,_rgba(39,27,19,0.56),_transparent_65%)]" />
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-border/70 bg-panel/65">
              <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <p>PulseBoard keeps the team pulse visible before small blockers turn into quiet churn.</p>
                <p>Built as a portfolio app for people-ops and HR-tech teams.</p>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
