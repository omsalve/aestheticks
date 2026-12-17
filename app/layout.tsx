import type { Metadata, Viewport } from "next";
import { Montserrat, Mulish, Pinyon_Script, Fragment_Mono } from "next/font/google";
import { Enhancements } from "@/components/Enhancements";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MetaPixel } from "@/components/funnel/Pixel";
import { SITE } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";
// component styles load after the base so their overrides win at equal specificity
import "../styles/chrome.css";
import "../styles/home.css";
import "../styles/work.css";
import "../styles/funnel.css";
import "../styles/connect.css";
import "../styles/services.css";
import "../styles/case.css";
import "../styles/preview.css";

/* Brand fonts: Nexa → Montserrat, Europa → Mulish, Bethany Elingston → Pinyon Script.
   Swap to next/font/local once the licensed files are supplied. */
const display = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });
const body = Mulish({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-body" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const mono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Aestheticks: branding & marketing, Mumbai", template: "%s · Aestheticks" },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", images: ["/work/coco-marina/cover.jpg"] },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

/* Hidden-until-revealed states only apply once JS has run (html.js). A 2s safety net forces
   everything visible if the observer never fires. */
const bootScript = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.add('reveal-all')},2000);`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  // the boot script adds `js` / `reveal-all` to <html> before hydration, so its classes differ by design
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${display.variable} ${body.variable} ${script.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {/* each route group brings its own chrome: (site) the full header/footer, (funnel) a distraction-free shell */}
        {children}
        <Enhancements />
        <SmoothScroll />
        <MetaPixel />
      </body>
    </html>
  );
}
