import type { Metadata } from "next";
import { Geist, Geist_Mono, Syncopate } from "next/font/google";
import "../styles/globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { SITE_URL } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syncopate = Syncopate({
  variable: "--font-syncopate",
  weight: "700",
  subsets: ["latin"],
});

const NAME = "Andre Renzo Añazco Huamanquispe";
const TITLE = `${NAME} — Full-stack Developer`;
const DESCRIPTION = `Portfolio of ${NAME}, full-stack developer from Arequipa, Peru. Building clean, minimal web experiences.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", siteName: NAME, type: "profile" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  url: SITE_URL,
  jobTitle: "Full-stack Developer",
  sameAs: [
    "https://github.com/AndreRH09",
    "https://www.linkedin.com/in/andr%C3%A9-renzo-a%C3%B1azco-huamanquispe/",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syncopate.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
