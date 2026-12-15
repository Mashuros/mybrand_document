export const SITE_URL = "https://tranngocduyanh.id.vn/";
export const SITE_NAME = "Duy Anh | Personal Website";
export const SITE_DESCRIPTION =
  "Exploring the connections between Data, Business, and Technology.";

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).toString();
}
