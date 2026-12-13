import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "./site.ts";

export function validGoogleSiteVerification(value: string | undefined): string | undefined {
  const token = value?.trim() ?? "";
  return /^[a-zA-Z0-9_-]+$/.test(token) ? token : undefined;
}

type PageMetadataOptions = {
  title: string;
  description: string;
  pathname: string;
  openGraphType?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  pathname,
  openGraphType = "website",
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(pathname);
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: openGraphType,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
