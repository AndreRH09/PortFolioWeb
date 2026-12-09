import type { Metadata } from "next";
import { Geist, Geist_Mono, Syncopate } from "next/font/google";
import "../styles/globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { SITE_URL, contact, skillGroups } from "@/lib/data";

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
const TITLE = `${NAME} | Full-stack Developer`;
const DESCRIPTION = `Full-stack developer in Arequipa, Peru. ${NAME} builds web and mobile products with Next.js, React, NestJS, Spring Boot and Kotlin.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: NAME,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", siteName: NAME, type: "profile", locale: "en_US", firstName: "Andre Renzo", lastName: "Añazco Huamanquispe" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: NAME,
  givenName: "Andre Renzo",
  familyName: "Añazco Huamanquispe",
  url: SITE_URL,
  jobTitle: "Full-stack Developer",
  description: DESCRIPTION,
  email: `mailto:${contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Arequipa", addressCountry: "PE" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Nacional de San Agustín de Arequipa", alternateName: "UNSA" },
  knowsAbout: skillGroups.flatMap((g) => g.items),
  sameAs: [contact.github, contact.linkedin],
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
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
