import type { Metadata } from "next";
import { Inter, Barlow_Condensed, Permanent_Marker } from "next/font/google";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingCTA from "@/components/FloatingCTA";
import { SITE_URL, pageMeta } from "@/lib/meta";
import "./globals.css";

// Body and UI. Hawkes Physiotherapy sets its site in Nimbus Sans (Adobe Fonts),
// a Helvetica-style grotesque; Inter is the closest free match.
const nunito = Inter({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

// Display. Bold condensed capitals, matching the type on the clinic's YouTube
// thumbnails ("ECCENTRIC REVERSE NORDIC CURLS"): the sporty side of the brand.
const fraunces = Barlow_Condensed({
  variable: "--font-fraunces",
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

// Signature accent: a coach's marker pen, like the chalkboard on the thumbnails.
const dancingScript = Permanent_Marker({
  variable: "--font-dancing-script",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: "Hawkes Physiotherapy Brand Guide",
    description: "The brand guide for Hawkes Physiotherapy, built by Hizmedia.",
    path: "/",
  }),
  // A pitch must never compete with the clinic's real site in Google.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fraunces.variable} ${dancingScript.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        {children}
        <FloatingCTA />
      </body>
    </html>
  );
}
