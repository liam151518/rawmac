import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
});

const source = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "Rawmac | Engineering Polymers",
  description:
    "Importer and stockist of engineering polymers for Southern African converters. Chi Mei since 1980. Branches in Johannesburg, Cape Town, Durban, and Gqeberha.",
  metadataBase: new URL("https://rawmac.co.za"),
  openGraph: {
    title: "Rawmac | Engineering Polymers",
    description:
      "The grade. On the floor. Nationwide stock of named engineering polymers.",
    images: [{ url: "/slab.png", width: 1376, height: 768 }],
  },
  icons: { icon: "/logo.png", apple: "/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#12151A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${source.variable} ${plex.variable} h-full`}
    >
      <body className="min-h-full">
        <div
          hidden
          dangerouslySetInnerHTML={{
            __html: `<!--
          THESIS: A materials house, not a brochure. Optical polymer as the proof; refuse icon-card industrial templates.
          OWN-WORLD: Graphite studio, steel type, Archivo condensed, rust jewelry from the live logo, hairline structure.
          STORY: Converter believes stock and people are real, then requests a grade.
          FIRST VIEWPORT: Mobile: full-bleed slab, type and CTA at the bottom. Desktop: condensed headline left, scroll-scrubbed optical slab right.
          FORM: Optical Compound. Seed: plan-pinned.
          FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
        -->`,
          }}
        />
        <a
          href="#materials"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-amber focus:px-4 focus:py-2 focus:text-graphite"
        >
          Skip to polymers
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
