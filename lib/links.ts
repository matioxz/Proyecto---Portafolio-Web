const PLACEHOLDER_EMAIL = "your-email@example.com";

export function isConfiguredLink(href: string): boolean {
  const normalized = href.trim().toLowerCase();

  if (!normalized || normalized === "#") {
    return false;
  }

  if (normalized.includes(PLACEHOLDER_EMAIL)) {
    return false;
  }

  return true;
}
