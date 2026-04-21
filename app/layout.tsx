import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Figtree, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-figtree",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pandaqa.ai"),
  title: {
    default: "PandaQA — AI QA for browser and manual testing",
    template: "%s | PandaQA",
  },
  description:
    "Describe browser tests in plain English. PandaQA's AI agent runs them in a real browser, records a video, and explains what broke. Built for QA, PM and Ops — no code.",
  keywords: [
    "AI QA testing",
    "no-code browser testing",
    "Playwright alternative",
    "visual test editor",
    "automated QA for non-engineers",
    "AI test automation",
    "end-to-end testing",
    "manual QA replacement",
  ],
  applicationName: "PandaQA",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://pandaqa.ai",
    siteName: "PandaQA",
    title: "PandaQA — AI QA for browser and manual testing",
    description:
      "Describe a test in plain English. The panda runs it, reports it, explains what broke. No Playwright, no code.",
    images: [
      {
        url: "/images/banner.png",
        width: 1200,
        height: 630,
        alt: "PandaQA — automate browser testing without code via AI prompts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PandaQA — AI QA for browser and manual testing",
    description:
      "Describe a test in plain English. The panda runs it, reports it, explains what broke.",
    images: ["/images/banner.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "PandaQA",
  description:
    "AI-powered QA testing tool for browser and manual testing. Write tests in plain English.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  url: "https://pandaqa.ai",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "Plain-English test authoring",
    "Real-browser test runs",
    "Video + trace reports",
    "AI root-cause analysis",
    "Desktop, tablet, mobile viewports",
  ],
};

const cursorGlowScript = `(function(){
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  var glow = document.getElementById("cursor-glow");
  if (!glow) return;
  var ticking = false, x = 0, y = 0;
  window.addEventListener("mousemove", function(e){
    x = e.clientX; y = e.clientY;
    if (!ticking) {
      requestAnimationFrame(function(){
        glow.style.setProperty("--cx", x + "px");
        glow.style.setProperty("--cy", y + "px");
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${figtree.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="dns-prefetch" href="https://rybbit.databasus.com" />
        <link rel="preload" href="/logo.svg" as="image" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-cream font-sans text-ink-900">
        {children}
        <Script id="cursor-glow-tracker" strategy="afterInteractive">
          {cursorGlowScript}
        </Script>
        <Script
          src="https://rybbit.databasus.com/api/script.js"
          data-site-id="6fae6913d32c"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
