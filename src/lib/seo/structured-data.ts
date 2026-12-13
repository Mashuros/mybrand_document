import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site.ts";

export function getSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        name: "Duy Anh",
        url: SITE_URL,
        description: SITE_DESCRIPTION,
      },
    ],
  };
}

export function serializeStructuredData(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
