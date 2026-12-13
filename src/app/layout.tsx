import type { Metadata } from "next";
import Script from "next/script";
import { DM_Serif_Display, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AnalyticsProvider } from "@/components/analytics/analytics-provider";
import { googleConsentBootstrap } from "@/components/analytics/google-consent-bootstrap";
import { getSiteStructuredData, serializeStructuredData } from "@/lib/seo/structured-data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo/site";
import { validClarityProjectId, validGaMeasurementId, validGoogleSiteVerification } from "@/lib/analytics/config";
import "./globals.css";

const editorial = DM_Serif_Display({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const analyticsEnabled = Boolean(
  validGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) ||
  (validClarityProjectId(process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID) &&
    process.env.NEXT_PUBLIC_CLARITY_PRIVACY_REVIEWED === "true"),
);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  verification: validGoogleSiteVerification(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION)
    ? { google: validGoogleSiteVerification(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) }
    : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${editorial.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        {validGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) ? (
          <Script id="google-consent-default" strategy="beforeInteractive">
            {googleConsentBootstrap}
          </Script>
        ) : null}
        {analyticsEnabled ? (
          <AnalyticsProvider>
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </AnalyticsProvider>
        ) : (
          <>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeStructuredData(getSiteStructuredData()) }}
        />
      </body>
    </html>
  );
}
