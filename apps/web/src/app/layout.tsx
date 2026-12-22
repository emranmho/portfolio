import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "600"],
});

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohammodullah Emran",
  jobTitle: "Software Engineer (Site Reliability)",
  worksFor: { "@type": "Organization", name: "ReliSource" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "Bangladesh",
  },
  sameAs: [
    "https://www.linkedin.com/in/emranmho",
    "https://github.com/emranmho",
    "https://dev.to/mohammodullah_emran_ceec4",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://emran.blog"),
  title: {
    default: "Mohammodullah Emran | Software Engineer (Site Reliability)",
    template: "%s · emran.blog",
  },
  description:
    "Software Engineer (Site Reliability) building and running .NET systems on Azure. Co-founder of SoftRitual. Based in Dhaka, Bangladesh.",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    siteName: "emran.blog",
    type: "website",
    url: "https://emran.blog",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <Nav />
        <main className="mx-auto w-full max-w-[1100px] flex-1 px-6">
          {children}
        </main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
