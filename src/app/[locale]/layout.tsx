import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ThemeProvider } from "@/components/theme-provider";
import { routing } from "@/i18n/routing";

import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600"]
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const path = locale === "sq" ? "/sq" : "/en";

  return {
    metadataBase: new URL("https://www.formamobilje.com"),
    title: {
      default: t("title"),
      template: `%s | ${t("brand")}`
    },
    description: t("description"),
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg"
    },
    keywords: t.raw("keywords"),
    alternates: {
      canonical: path,
      languages: {
        sq: "/sq",
        en: "/en",
        "x-default": "/sq"
      }
    },
    openGraph: {
      siteName: "Forma Mobilje",
      title: t("ogTitle"),
      description: t("ogDescription"),
      type: "website",
      locale: locale === "sq" ? "sq_XK" : "en_US",
      alternateLocale: locale === "sq" ? ["en_US"] : ["sq_XK"],
      url: path,
      images: [
        {
          url: "/projects/forma-project-13.webp",
          width: 1800,
          height: 1350,
          alt: t("imageAlt")
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: t("ogTitle"),
      description: t("ogDescription")
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Forma Mobilje",
    legalName: "Forma Mobilje",
    url: "https://www.formamobilje.com",
    image: "https://www.formamobilje.com/projects/forma-project-13.webp",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pristina - Rruga Abedin Sogojeva",
      addressLocality: "Pristina",
      addressRegion: "Kosovo",
      postalCode: "10000",
      addressCountry: "AL"
    },
    areaServed: "Kosovo",
    telephone: "+38345687650",
    priceRange: "€€",
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=Rruga%20Abedin%20Sogojeva%2C%20Pristina%2C%20Kosovo%2010000",
    openingHours: "Mo-Sa 09:00-18:00",
    sameAs: [
      "https://www.facebook.com/formamobilje",
      "https://www.instagram.com/mobiljeforma"
    ],
    makesOffer:
      locale === "sq"
        ? [
            "Kuzhina me porosi",
            "Garderoba",
            "Dollape",
            "TV komoda",
            "MDF High Gloss",
            "MDF Supermat",
            "Melamine"
          ]
        : [
            "Custom Kitchens",
            "Wardrobes",
            "Closets",
            "TV Units",
            "MDF High Gloss",
            "MDF Supermat",
            "Melamine"
          ]
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </body>
    </html>
  );
}
