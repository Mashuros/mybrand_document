import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME, SOCIAL_IMAGE_ALT, SOCIAL_IMAGE_PATH } from "./site.ts";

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
      images: [{ url: absoluteUrl(SOCIAL_IMAGE_PATH), width: 1200, height: 630, alt: SOCIAL_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: absoluteUrl(SOCIAL_IMAGE_PATH), width: 1200, height: 630, alt: SOCIAL_IMAGE_ALT }],
    },
  };
}
