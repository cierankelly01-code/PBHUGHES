import type { Metadata } from "next";
import { Besley, Archivo } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const besley = Besley({
  variable: "--font-besley",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: `Family-run building maintenance in ${site.serviceArea}. Gas engineers by trade — refurbs, extensions, heating and landlord property care, three generations deep.`,
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      // the inline "js" class script below mutates <html> pre-hydration
      suppressHydrationWarning
      className={`${besley.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* gates reveal-animation CSS — content stays visible when JS is off */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {children}
      </body>
    </html>
  );
}
