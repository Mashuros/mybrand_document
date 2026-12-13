export const SITE_URL = "https://tranngocduyanh.id.vn/";
export const SITE_NAME = "Duy Anh | Personal Website";
export const SITE_DESCRIPTION =
  "A personal website documenting projects, thoughts, learning, and interests.";

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, SITE_URL).toString();
}
