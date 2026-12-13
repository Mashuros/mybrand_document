import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "./site.ts";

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
