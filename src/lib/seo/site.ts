export const SITE_URL = "https://tranngocduyanh.id.vn/";
export const SITE_NAME = "Duy Anh | Personal Website";
export const SITE_DESCRIPTION =
  "Exploring the connections between Data, Business, and Technology.";
export const SOCIAL_IMAGE_PATH = "/images/duy-anh-open-graph.jpg";
export const SOCIAL_IMAGE_ALT = "Portrait of Duy Anh in a white shirt against a light background.";

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).toString();
}
