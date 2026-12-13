export function validGaMeasurementId(value: string | undefined): string {
  const id = value?.trim() ?? "";
  return /^G-[A-Z0-9]+$/i.test(id) ? id : "";
}

export function validClarityProjectId(value: string | undefined): string {
  const id = value?.trim() ?? "";
  return /^[a-z0-9]+$/i.test(id) ? id : "";
}

export function validGoogleSiteVerification(value: string | undefined): string | undefined {
  const token = value?.trim() ?? "";
  return /^[a-zA-Z0-9_-]+$/.test(token) ? token : undefined;
}
